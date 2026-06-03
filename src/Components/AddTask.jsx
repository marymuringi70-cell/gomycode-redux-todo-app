import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/taskSlice";

function AddTask() {
  const [description, setDescription] = useState("");

  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!description.trim()) return;

    dispatch(
      addTask({
        id: Date.now(),
        description,
        isDone: false,
      })
    );

    setDescription("");
  };

  return (
    <div className="flex gap-2 mb-6">
      <input
        type="text"
        placeholder="Add task"
        value={description}
        onChange={(e) =>
          setDescription(e.target.value)
        }
        className="border p-2 rounded w-full"
      />

      <button
        onClick={handleAdd}
        className="bg-blue-500 text-white px-4 rounded"
      >
        Add
      </button>
    </div>
  );
}

export default AddTask;