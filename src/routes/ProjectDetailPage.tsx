import { ProjectHeader } from '@/features/projects/components/ProjectHeader'
import { TaskList } from '@/features/tasks/components/TaskList'
import { useParams } from 'react-router'

export function ProjectDetailPage() {
  const { projectId } = useParams()

  if (!projectId) {
    return <p>Ce projet n'existe pas</p>
  }

  return (
    <div className="flex flex-col gap-8">
      <ProjectHeader projectId={projectId} />
      <TaskList projectId={projectId} />
    </div>
  )
}
