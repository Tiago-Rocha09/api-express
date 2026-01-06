import axios from "axios";
import { InstanceGateway } from "./instance.gateway.js";

export class InstanceGatewayOwen implements InstanceGateway {
  async create(name: string): Promise<string> {
    try {
      const response = await axios.post(
        `${process.env.OWEN_NEW_API_WHATS}/manager/createNew`,
        {
          instanceName: name,
          webhookUrl: process.env.OWEN_API_CALLBACK,
        },
        {
          headers: {
            Authorization: `Bearer ${process.env.OWEN_API_ADMIN_KEY}`,
          },
        }
      );
      if (!response.data?.tokenKey) {
        return null;
      }
      return response.data.tokenKey;
    } catch (error) {
      console.log({ error });
      return null;
    }
  }

  async delete(token: string): Promise<boolean> {
    try {
      const response = await axios.delete(
        `${process.env.OWEN_NEW_API_WHATS}/manager/delete`,
        {
          params: {
            tokenKey: token,
          },
          headers: {
            Authorization: `Bearer ${process.env.OWEN_API_ADMIN_KEY}`,
          },
        }
      );

      return true;
    } catch (error) {
      console.log({ error });
      return false;
    }
  }
}
