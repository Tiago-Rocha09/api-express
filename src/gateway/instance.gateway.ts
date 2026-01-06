export abstract class InstanceGateway{
    abstract create(name: string): Promise<string>
    abstract delete(token: string): Promise<boolean>
}