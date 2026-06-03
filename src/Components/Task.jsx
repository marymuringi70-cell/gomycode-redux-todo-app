import { useState } from "react";
import { useDispatch } from "react-redux";
import {
  toggleTask,
  editTask,
} from "../redux/taskSlice";

function Task({ task }) {
  const dispatch = useDispatch();

  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(
    task.description
  );

  const saveEdit = () => {
    dispatch(
      editTask({
        id: task.id,
        description: text,
      })
    );

    setEditing(false);
  };

  return (
    <div className="border p-3 rounded mb-3 flex justify-between">
      <div>
        {editing ? (
          <input
            value={text}
            onChange={(e) =>
              setText(e.target.value)
            }
            className="border p-1"
          />
        ) : (
          <p
            className={
              task.isDone
                ? "line-through"
                : ""
            }
          >
            {task.description}
          </p>
        )}
      </div>

      <div className="flex gap-2">
        <button
          onClick={() =>
            dispatch(toggleTask(task.id))
          }
          className="bg-green-500 text-white px-2 rounded"
        >
          Done
        </button>

        {editing ? (
          <button
            onClick={saveEdit}
            className="bg-blue-500 text-white px-2 rounded"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() =>
              setEditing(true)
            }
            className="bg-yellow-500 text-white px-2 rounded"
          >
            Edit
          </button>
        )}
      </div>
    </div>
  );
}

export default Task;