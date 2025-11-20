import * as z from "zod";


export const SpecForgeConfigSchema = z.object({
    input: z.object({
        file: z.string().describe("Path to the input OpenAPI spec"),
    }),
    output: z.object({
        file: z.string().describe("Path where the output file will be generated"),
    }),
    project: z.object({
        displayName: z.string(),
        description: z.string(),
        icon: z.string(),
        version: z.number().int().nonnegative(),
    }),
});

export type SpecForgeConfig = z.infer<typeof SpecForgeConfigSchema>;