import { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const TaskList = ({ data }) => {
    const [, setUserData] = useContext(AuthContext)

    const handleTaskStatus = (taskIdx, status) => {
        setUserData((prev) =>
            prev.map((emp) => {
                if (emp.id !== data.id) return emp
                const updatedTasks = emp.tasks.map((task, idx) =>
                    idx === taskIdx
                        ? {
                              ...task,
                              newTask: false,
                              active: status === 'active',
                              completed: status === 'completed',
                              failed: status === 'failed',
                          }
                        : task
                )
                const taskCounts = {
                    newTask: updatedTasks.filter((t) => t.newTask).length,
                    active: updatedTasks.filter((t) => t.active).length,
                    completed: updatedTasks.filter((t) => t.completed).length,
                    failed: updatedTasks.filter((t) => t.failed).length,
                }
                return { ...emp, tasks: updatedTasks, taskCounts }
            })
        )
    }

    return (
        <div id='tasklist' className='h-[50%] overflow-x-auto flex items-center justify-start gap-5 flex-nowrap w-full py-1 mt-16'>
            {data.tasks.map((elem, idx) => {
                if (elem.newTask) {
                    return <NewTask key={idx} data={elem} onAccept={() => handleTaskStatus(idx, 'active')} />
                }
                if (elem.active) {
                    return (
                        <AcceptTask
                            key={idx}
                            data={elem}
                            onComplete={() => handleTaskStatus(idx, 'completed')}
                            onFail={() => handleTaskStatus(idx, 'failed')}
                        />
                    )
                }
                if (elem.completed) {
                    return <CompleteTask key={idx} data={elem} />
                }
                if (elem.failed) {
                    return <FailedTask key={idx} data={elem} />
                }
                return null
            })}
        </div>
    )
}

export default TaskList