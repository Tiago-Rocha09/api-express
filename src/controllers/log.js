import { connection } from "../db/index.js";
import { Errors } from "../util/error.js";
import { Success } from "../util/success.js";
async function registerLog({
  errorFile,
  errorFunction,
  type = "error",
  errorData,
  body = null
}) {
  try {
    if (process.env.ENV !== "prod") {
      return;
    }

    await connection("log").insert({
      file: errorFile,
      function: errorFunction,
      data: errorData,
      type,
      body
    });
  } catch (error) {
    console.log({ error });
  }
}

async function listLogs(req, res) {
  try {
    const { root } = req;
    const {
      rowsPerPage,
      page,
      startDate,
      endDate,
      errorFunction,
      errorFile,
      searchTerm,
      type,
    } = req.query;

    if (Number(root) !== 1) {
      return res.sendError(Errors.ACCESS_DENIED_USER, 400);
    }

    let resultCount = connection("log").select({
      count: connection.raw("COUNT(log.id)"),
    });

    let resultsData = connection("log")
      .select({
        file: "log.file",
        function: "log.function",
        data: "log.data",
        body: "log.body",
        type: "log.type",
        createdAt: "log.created_at",
      })
      .orderBy("log.created_at", "desc")
      .limit(rowsPerPage)
      .offset(rowsPerPage * page);

    resultsData = resultsData.where((builder) => {
      if (type) {
        builder.andWhere({ "log.type": type });
      }
      if (startDate) {
        builder.andWhereRaw("log.created_at >= ?", [startDate]);
      }
      if (endDate) {
        builder.andWhereRaw("log.created_at <= ?", [endDate]);
      }
      if (errorFunction) {
        builder.andWhere({ "log.function": errorFunction });
      }
      if (errorFile) {
        builder.andWhere({ "log.file": errorFile });
      }
      if (searchTerm) {
        builder.andWhere(function () {
          this.whereRaw(`log.file LIKE ?`, [`%${searchTerm}%`])
            .orWhereRaw(`log.function LIKE ?`, [`%${searchTerm}%`])
            .orWhereRaw(`log.data LIKE ?`, [`%${searchTerm}%`]);
        });
      }
    });

    resultCount = resultCount.where((builder) => {
      if (type) {
        builder.andWhere({ "log.type": type });
      }
      if (startDate) {
        builder.andWhereRaw("log.created_at >= ?", [startDate]);
      }
      if (endDate) {
        builder.andWhereRaw("log.created_at <= ?", [endDate]);
      }
      if (errorFunction) {
        builder.andWhere({ "log.function": errorFunction });
      }
      if (errorFile) {
        builder.andWhere({ "log.file": errorFile });
      }
      if (searchTerm) {
        builder.andWhereRaw(
          `log.file LIKE "%?%" OR log.function LIKE "%?%" OR log.data LIKE "%?%"`,
          [searchTerm, searchTerm, searchTerm]
        );
      }
    });

    resultsData = await resultsData;
    resultCount = await resultCount;
    return res.json({
      msg: Success.LIST_SUCCESSFULL,
      data: {
        items: resultsData,
        total: resultCount[0]?.count,
      },
    });
  } catch (error) {
    const errorData = {
      name: error.name,
      message: error.message,
      stack: error.stack,
    };
    registerLog({
      errorFile: "logs.js",
      errorFunction: "listLogs",
      errorData: JSON.stringify(errorData),
    });
    return res.sendError(Errors.FAILED_LIST, 500);
  }
}

async function listLogsFilters(req, res) {
  try {
    const { root } = req;

    if (Number(root) !== 1) {
      return res.sendError(Errors.ACCESS_DENIED_USER, 400);
    }

    const [resultsFile, resultsFunction, resultsType] = await Promise.all([
      connection("log")
        .distinct("file")
        .select({ label: "file", value: "file" }),
      connection("log")
        .distinct("function")
        .select({ label: "function", value: "function" }),
      connection("log")
        .distinct("type")
        .select({ label: "type", value: "type" }),
    ]);

    return res.json({
      msg: Success.LIST_SUCCESSFULL,
      data: {
        files: resultsFile,
        functions: resultsFunction,
        types: resultsType,
      },
    });
  } catch (error) {
    const errorData = {
      name: error.name,
      message: error.message,
      stack: error.stack,
    };
    registerLog({
      errorFile: "logs.js",
      errorFunction: "listLogsFilters",
      errorData: JSON.stringify(errorData),
    });
    return res.sendError(Errors.FAILED_LIST, 500);
  }
}

export { registerLog, listLogs, listLogsFilters };
