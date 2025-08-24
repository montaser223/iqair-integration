import { injectable } from "inversify";
import * as log4js from "log4js";
import { ILogger } from "../types/ILogger";

@injectable()
export class Logger implements ILogger {
  private logger: log4js.Logger;

  constructor() {
    log4js.configure({
      appenders: {
        console: { type: "console" },
      },
      categories: {
        default: { appenders: ["console"], level: "info" },
      },
    });
    this.logger = log4js.getLogger();
  }

  public info(message: string): void {
    this.logger.info(message);
  }

  public warn(message: string): void {
    this.logger.warn(message);
  }

  public error(message: string): void {
    this.logger.error(message);
  }

  public debug(message: string): void {
    this.logger.debug(message);
  }
}
