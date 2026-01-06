import { UserRepositoryKnex } from "../repositories/user/user.repository.knex.js";
import { connection } from "../db/index.js";
import { Errors } from "../util/error.js";
import { NextFunction, Request, Response } from "express";

const userRepositoryKnex = new UserRepositoryKnex(connection);

type ProjectPermissionsProps = {
  checkBodyParam?: string;
  checkQueryParam?: string;
  checkUrlParam?: string;
};
function projectPermissions(props?: ProjectPermissionsProps) {
  return async function (req: Request, res: any, next: NextFunction) {
    try {
      const userId = req.user?.id;

      if (userId) {
        // Fetch project IDs from the database
        const projectIds = await userRepositoryKnex.findUserProjects(userId);
        req.projectPermissions = projectIds;
        if (props?.checkBodyParam) {
          if (projectIds.indexOf(Number(req.body[props.checkBodyParam])) === -1)
            return res.sendError(Errors.PROJECT_DENIED_USER, 403);
        }
        if (props?.checkQueryParam) {
          if (
            projectIds.indexOf(Number(req.query[props.checkQueryParam])) === -1
          )
            return res.sendError(Errors.PROJECT_DENIED_USER, 403);
        }
        if (props?.checkUrlParam) {
          if (
            projectIds.indexOf(Number(req.params[props.checkUrlParam])) === -1
          )
            return res.sendError(Errors.PROJECT_DENIED_USER, 403);
        }
        next();
      } else {
        return res.sendError(Errors.NOT_AUTHENTICATED, 401);
      }
    } catch (error) {
      console.log(error);
      return res.sendError(Errors.PROJECT_DENIED_USER, 403);
    }
  };
}

export { projectPermissions };
