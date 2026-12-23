interface MorphDomOptions {
    getNodeKey?: (node: Node) => any;
    onBeforeNodeAdded?: (node: Node, parent: Node) => false | Node;
    onNodeAdded?: (node: Node) => void;
    onBeforeElUpdated?: (fromEl: HTMLElement, toEl: HTMLElement) => boolean;
    onElUpdated?: (el: HTMLElement) => void;
    onBeforeNodeDiscarded?: (node: Node) => boolean;
    onNodeDiscarded?: (node: Node) => void;
    onBeforeElChildrenUpdated?: (fromEl: HTMLElement, toEl: HTMLElement) => boolean;
    skipFromChildren?: (fromEl: HTMLElement) => boolean;
    addChild?: (parent: HTMLElement, child: HTMLElement) => void;
    childrenOnly?: boolean;
    keyedRoot?: boolean;
    indexInstead?: Map<Node, Node>;
    onBeforeNodeMoved?: (node: Node, newParent: Node) => Node;
    onBeforeCleanup?: (
        morph: (fromNode: Node, toNode: Node) => Node,
        getPendingRemoval: (node: Node) => Node | null,
    ) => void;
}

declare function morphdom(
    fromNode: Node,
    toNode: Node | string,
    options?: MorphDomOptions,
): Node;

export default morphdom;
