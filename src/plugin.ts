import cds from "@sap/cds";
import { parseConfig } from "./config";

const env = cds.env as unknown as Record<string, unknown>;
const config = parseConfig(env.capPluginTemplate);

if (config.enabled) {
  cds.on("serving", (service) => {
    if (service instanceof cds.ApplicationService) {
      service.before("READ", "*", (req) => {
        req.http?.res?.setHeader("x-cap-plugin-template", "enabled");
      });
    }
  });
}
