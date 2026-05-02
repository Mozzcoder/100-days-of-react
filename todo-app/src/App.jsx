/**
 * useState: we are importing a react feature called useState
 * It is a hook in reactJs.
 *
 * what are hooks:
 * In the most basic node.js dev sense:
 *
 * Hooks let frontend functions behave like
 * long-running stateful objects.
 *
 * Here useState hook is used which allows component to:
 * - Store Data
 * - Update Data
 * - Automatically re-render UI when data changes
 */
import { useState } from "react"

/**
 * importing CSS file
 */
import "./index.css"

/**
 * This is a react component.
 *
 * A component is basically a function
 * which returns UI.
 */
function App() {

  /**
   * useState is one of the most important React patterns.
   *
   * useState returns an array:
   * [currentValue, updateFunction]
   *
   * We destructure that array.
   *
   * task = current value
   * setTask = function to update value
   *
   * Query:
   * Why 2 variables?
   *
   * Because React wants controlled updates.
   *
   * React tracks updates through setter functions.
   */

  // state for input field
  const [task, setTask] = useState("")

  /**
   * Same concept as above.
   *
   * Difference:
   * Initial value is an empty array instead of string.
   */

  // state for task list
  const [tasks, setTasks] = useState([])

  /**
   * Arrow function
   */

  // add task
  const addTask = () => {

    /**
     * trim():
     * Removes spaces from both sides
     */

    if (task.trim() === "") return

    /**
     * ...tasks creates a NEW array
     * with old tasks + new task
     *
     * Why not use push()?
     *
     * Because React discourages mutation.
     *
     * Mutation:
     * Directly changing existing data
     * instead of creating new data.
     *
     * React prefers immutability because
     * React detects changes better this way.
     */

    setTasks([...tasks, task])

    /**
     * clear input field
     */
    setTask("")
  }

  /**
   * delete task function
   */
  const deleteTask = (indexToDelete) => {

    /**
     * filter() creates a NEW array
     * excluding selected task
     */

    const updatedTasks = tasks.filter(
      (_, index) => index !== indexToDelete
    )

    setTasks(updatedTasks)
  }

  /**
   * We return JSX
   *
   * What is JSX?
   *
   * Looks like HTML
   * but actually JavaScript syntax extension.
   *
   * React converts JSX into JavaScript
   * behind the scenes.
   */

  return (

    <div className="container">

      <div className="todo-box">

        <h1>To Do App</h1>

        <div className="input-section">

          <input
            type="text"
            placeholder="Enter task"

            /*
             * VERY IMPORTANT
             *
             * This makes input a:
             * Controlled Component
             *
             * Meaning:
             * Input value comes from React state
             */
            value={task}

            /*
             * This updates state
             * when user types.
             */
            onChange={(e) => setTask(e.target.value)}
          />

          <button onClick={addTask}>
            Add
          </button>

        </div>

        <ul>

          {tasks.map((item, index) => (

            <li
              key={index}
              className="task-item"
            >

              <span>
                {item}
              </span>

              <button
                className="delete-btn"
                onClick={() => deleteTask(index)}
              >
                Delete
              </button>

            </li>

          ))}

        </ul>

      </div>

    </div>
  )
}

/**
 * for this:
 *
 * <button onClick={addTask}>Add</button>
 *
 * Important Difference
 *
 * CORRECT:
 * onClick={addTask}
 *
 * WRONG:
 * onClick={addTask()}
 *
 * Why?
 *
 * Because second version executes immediately
 * during render.
 */

export default App