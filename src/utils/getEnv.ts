import { readFileSync } from "fs";
import { resolve } from "path";
import { parse } from "dotenv";

export function isDevFn(mode: string): boolean {
  return mode === "development";
}

export function isProdFn(mode: string): boolean {
  return mode === "production";
}

export function wrapperEnv(envConf: Recordable): ViteEnv {
  const ret: any = {};

  for (const envName of Object.keys(envConf)) {
    let realName = envConf[envName].replace(/\\n/g, "\n");
    realName =
      realName === "true" ? true : realName === "false" ? false : realName;

    if (envName === "VITE_PORT") {
      realName = Number(realName); // ✅ 端口号转数字
    }
    if (envName === "VITE_PROXY") {
      try {
        realName = JSON.parse(realName); // ✅ 代理配置转JSON对象
      } catch (error) {
        console.log(error);
      }
    }
    ret[envName] = realName;
    process.env[envName] = realName; // ✅ 设置到process.env
  }
  return ret;
}

export function getEnvConfig(
  match = "VITE_GLOB_",
  confFiles = [".env", ".env.production"]
) {
  let envConfig = {};
  confFiles.forEach((item) => {
    try {
      const env = parse(readFileSync(resolve(process.cwd(), item)));
      envConfig = { ...envConfig, ...env }; // ✅ 合并多个环境文件
    } catch (error) {
      console.error(`Error in parsing ${item}`, error);
    }
  });

  // ✅ 只保留指定前缀的环境变量
  Object.keys(envConfig).forEach((key) => {
    const reg = new RegExp(`^(${match})`);
    if (!reg.test(key)) {
      Reflect.deleteProperty(envConfig, key);
    }
  });
  return envConfig;
}
