export abstract class ContactGateway {
  abstract search(instanceId: number, phoneNumber: string): Promise<any>;
  abstract create(
    instanceId: number,
    phoneNumber: string,
    name: string
  ): Promise<boolean>;
}
