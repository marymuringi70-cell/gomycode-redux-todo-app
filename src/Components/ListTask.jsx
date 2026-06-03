import { useSelector } from "react-redux";
import { useState } from "react";
import Task from "./Task";

function ListTask() {
  const tasks = useSelector(
    (state) => state.tasks.tasks
  );

  const [filter, setFilter] =
    useState("all");

  const filteredTasks = tasks.filter(
    (task) => {
      if (filter === "done")
        return task.isDone;

      if (filter === "notDone")
        return !task.isDone;

      return true;
    }
  );

  return (
    <>
      <div className="mb-4">
        <select
          onChange={(e) =>
            setFilter(e.target.value)
          }
          className="border p-2 rounded"
        >
          <option value="all">
            All
          </option>

          <option value="done">
            Done
          </option>

          <option value="notDone">
            Not Done
          </option>
        </select>
      </div>

      {filteredTasks.map((task) => (
        <Task
          key={task.id}
          task={task}
        />
      ))}
    </>
  );
}

export default ListTask;