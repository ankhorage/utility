export interface GenerateAsyncPrevious<TOutput, TFeedback> {
  readonly feedback: TFeedback;
  readonly output: TOutput;
}

export interface GenerateAsyncContext<TOutput, TFeedback> {
  readonly index: number;
  readonly previous?: GenerateAsyncPrevious<TOutput, TFeedback>;
}

export type GenerateAsyncExecutor<TInput, TOutput, TFeedback> = (
  input: TInput,
  context: GenerateAsyncContext<TOutput, TFeedback>,
) => Promise<TOutput> | TOutput;
