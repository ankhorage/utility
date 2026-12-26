export interface ConfirmationButton {
  readonly text: string;
  readonly style?: 'cancel' | 'default' | 'destructive';
  readonly onPress?: () => void;
}

export type ConfirmationAlert = (
  title: string,
  message?: string,
  buttons?: readonly ConfirmationButton[],
) => void;

export interface ConfirmationDependencies {
  readonly alert: ConfirmationAlert;
  readonly preferConfirm?: boolean;
  readonly confirm?: (message: string) => boolean;
}

export interface ConfirmationRequest {
  readonly confirmText: string;
  readonly message: string;
  readonly title: string;
  readonly cancelText?: string;
  readonly destructive?: boolean;
}

export type CommitSelectionResult =
  'already-finalized' | 'already-selected' | 'committed' | 'empty' | 'moved' | 'preview' | 'stale';

export interface InteractionModifiers {
  readonly altKey?: boolean;
  readonly ctrlKey?: boolean;
  readonly metaKey?: boolean;
  readonly shiftKey?: boolean;
}

export type SelectionActivationKind = 'keyboard' | 'pointer' | 'touch';

export interface SelectionInteractionInput {
  readonly kind: SelectionActivationKind;
  readonly modifiers?: InteractionModifiers;
}

export interface InteractionSelectionTransaction<TValue> {
  finalized: boolean;
  moved: boolean;
  readonly path: TValue[];
  readonly transactionId: number;
}

export interface StationarySelectionCoordinator<TValue> {
  readonly trackerRef: { current: InteractionSelectionTransaction<TValue> | null };
  readonly beginTransaction: () => number;
  readonly clearTransaction: (generation?: number) => void;
  readonly commitSelection: (
    isEnabled: boolean,
    selectedValue: null | TValue,
    selectValue: (value: null | TValue) => void,
    generation: number,
  ) => CommitSelectionResult;
  readonly getTransaction: () => InteractionSelectionTransaction<TValue> | null;
  readonly markMoved: (generation: number) => void;
  readonly recordNode: (value: TValue, generation: number) => void;
}

export interface StationaryPointerInput {
  readonly button: number;
  readonly interactionId: number;
  readonly isPrimary: boolean;
  readonly kind: 'pointer';
  readonly pointerId: number;
  readonly pointerType: string;
}

export interface StationaryTouchInput {
  readonly interactionId: number;
  readonly kind: 'touch';
  readonly touchId: string;
}

export type StationarySelectionInput = StationaryPointerInput | StationaryTouchInput;

export interface StationarySelectionInputState<TValue> {
  readonly beginTransaction: (recordNode: (value: TValue) => void) => void;
  readonly clear: () => void;
  readonly completePendingInteraction: () => void;
  readonly getPendingPath: () => readonly TValue[];
  readonly recordNode: (value: TValue, input: StationarySelectionInput) => boolean;
}
