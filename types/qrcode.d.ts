declare module "qrcode" {
  type QRCodeMatrix = { modules: { size: number; get(row: number, column: number): boolean } };
  const QRCode: { create(text: string, options?: { errorCorrectionLevel?: "L" | "M" | "Q" | "H" }): QRCodeMatrix };
  export default QRCode;
}
