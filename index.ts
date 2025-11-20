import {YAML} from "bun";
import SwaggerParser = require("@apidevtools/swagger-parser");
import {OpenAPIV3} from "openapi-types";
import {INodeTypeDescription} from 'n8n-workflow';
import {SpecForgeConfigSchema, SpecForgeConfig} from './lib/specForgeConfigSchema.ts';
import {NodeBuilder} from "./lib/nodeBuilder.ts";
import {descapitalize, toCamelCase} from "./lib/stringUtil.ts";
import path from 'node:path';


async function readSpecForgeFile(filePath: string): Promise<SpecForgeConfig> {
    const file = Bun.file(filePath);
    const fileContent = await file.text();
    return SpecForgeConfigSchema.parse(YAML.parse(fileContent));
}

async function parseOpenApiFile(openapiIndex: string): Promise<OpenAPIV3.Document> {
    return (await SwaggerParser.dereference(openapiIndex)) as OpenAPIV3.Document;
}

async function loadOpenApiDom(forgeFilePath: string, forgeConfig: SpecForgeConfig): Promise<OpenAPIV3.Document> {
    const forgeFileParent = path.resolve(path.dirname(forgeFilePath));

    const openApiFileAbsolutPath = path.isAbsolute(forgeConfig.input.file) ?
        forgeConfig.input.file :
        path.join(forgeFileParent, forgeConfig.input.file);
    return await parseOpenApiFile(openApiFileAbsolutPath);
}

function groupPathsByTag(openApiPaths: OpenAPIV3.PathsObject) {


}

async function main() {
    const forgeFilePath = 'sample/pihole/n8n-specforge.yml';
    const forgeConfig = await readSpecForgeFile(forgeFilePath);
    const openApiFile = await loadOpenApiDom(forgeFilePath, forgeConfig);

    const nodeBuilder = new NodeBuilder();
    nodeBuilder.setDescription({
        description: forgeConfig.project.description,
        name: forgeConfig.project.displayName.toLowerCase(),
        displayName: forgeConfig.project.displayName,
        version: forgeConfig.project.version,
    });
    const resources = openApiFile.tags?.map(({name}) => ({name: name, value: toCamelCase(name)}));
    nodeBuilder.addPropResources(resources);
    console.log(openApiFile.paths);
    // console.log(nodeBuilder.node.properties[0].options);
}

main();


// export interface INodeTypeDescription extends INodeTypeBaseDescription {
//     version: number | number[];
//     defaults: NodeDefaults;
//     inputs: Array<NodeConnectionType | INodeInputConfiguration> | ExpressionString;
//     outputs: Array<NodeConnectionType | INodeOutputConfiguration> | ExpressionString;
//     properties: INodeProperties[];
// }