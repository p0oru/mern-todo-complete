import mongoose, { Schema, Document } from 'mongoose';

export interface ITask {
  title: string;
  completed: boolean;
}

export interface ITaskDocument extends ITask, Document {}

const TaskSchema: Schema = new Schema<ITask>(
  {
    title: {
      type: String,
      required: [true, 'Task title is required'],
      trim: true,
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const Task = mongoose.model<ITaskDocument>('Task', TaskSchema);

export default Task;
