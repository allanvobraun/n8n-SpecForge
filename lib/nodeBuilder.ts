import type {INodeTypeDescription} from "n8n-workflow";
import type {INodeProperties} from "n8n-workflow/dist/esm/interfaces";

export type NodeDescription = Pick<INodeTypeDescription, 'description' | 'displayName' | 'name' | 'version'>;

export class NodeBuilder {
    node: Partial<INodeTypeDescription> = {
        properties: []
    };

    setDescription(description: NodeDescription) {
        this.node.description = description.description;
        this.node.displayName = description.displayName;
        this.node.name = description.name;
        this.node.version = description.version;
        this.node.defaults = {name: description.name};
    }

    addPropResources(options: INodeProperties['options']) {
        if (!options) {
            return;
        }
        this.node.properties?.push({
            default: options[0].name,
            displayName: 'Resource',
            name: 'resource',
            type: 'options',
            noDataExpression: true,
            options: options
        });
    }

    addPropOperation(resource: string, options: INodeProperties['options']) {
        if (!options) {
            return;
        }
        this.node.properties?.push(
            {
                default: options[0].name,
                displayName: 'Operation',
                name: 'operation',
                type: 'options',
                noDataExpression: true,
                options: options,
                displayOptions: {
                    show: {
                        resource: [resource],
                    },
                },
            }
        )
    }
}