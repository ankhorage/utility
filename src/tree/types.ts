export interface TreeAdapter<TNode, TId = string> {
  readonly getChildren: (node: TNode) => readonly TNode[] | undefined;
  readonly getId: (node: TNode) => TId;
  readonly withChildren: (node: TNode, children: readonly TNode[]) => TNode;
}

export interface TreeCloneAdapter<TNode, TId = string> extends TreeAdapter<TNode, TId> {
  readonly withId: (node: TNode, id: TId) => TNode;
}

export interface TreeNodeLocation<TNode> {
  readonly index: number;
  readonly node: TNode;
  readonly parent: null | TNode;
}

export interface TreeRemovalResult<TNode> {
  readonly removed: TNode | undefined;
  readonly root: TNode | undefined;
}

export interface TreeInsertionResult<TNode> {
  readonly inserted: boolean;
  readonly root: TNode;
}
