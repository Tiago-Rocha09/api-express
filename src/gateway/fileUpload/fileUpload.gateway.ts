export abstract class FileUploadGateway {
  abstract create(
    file: Express.Multer.File,
    fileName: string
  ): Promise<boolean>;
  // abstract delete(token: string): Promise<boolean>
}
