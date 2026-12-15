import { TaskItem } from '@/features/tasks/components/TaskItem'
import type { Task } from '@/features/tasks/types'
import { cn } from '@/shared/lib/cn'

import { useEffect, useId, useRef, useState, type ReactNode } from 'react'

type TaskGroupProps = {
  tasks: Task[]
  title: string
  projectId: string
  defaultOpen?: boolean
  emptyMessage?: string
  children?: ReactNode
}

export function TaskGroup({
  title,
  tasks,
  projectId,
  children,
  defaultOpen = false,
  emptyMessage,
}: TaskGroupProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen)
  const contentId = useId()

  const listRef = useRef<HTMLUListElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const focusIndexRef = useRef<number | null>(null)

  useEffect(() => {
    const index = focusIndexRef.current
    if (index === null) return
    focusIndexRef.current = null

    const checkboxes = listRef.current?.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')
    const target = checkboxes?.[Math.min(index, checkboxes.length - 1)]

    if (target) target.focus()
    else buttonRef.current?.focus()
  }, [tasks.length])

  const handleToggle = (index: number) => {
    focusIndexRef.current = index
  }

  if (tasks.length === 0 && !emptyMessage) return null

  return (
    <div>
      <h3>
        <button
          type="button"
          ref={buttonRef}
          className="flex min-h-11 items-center gap-3.5 rounded-lg pr-2"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls={contentId}
        >
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={cn('transition-transform duration-200', !isOpen && '-rotate-90')}
          >
            <path d="M5 8l5 5 5-5"></path>
          </svg>
          <span className="text-subtitle">{title}</span>
          <span className="flex size-7.5 items-center justify-center rounded-full bg-lilac-100 px-2 font-bold text-lilac-800">
            {tasks.length}
          </span>
        </button>
      </h3>
      <div
        id={contentId}
        hidden={!isOpen}
        className="overflow-hidden rounded-2xl bg-white shadow-card"
      >
        {children}
        {tasks.length === 0 ? (
          !children && <p className="px-5 py-4">{emptyMessage}</p>
        ) : (
          <ul ref={listRef}>
            {tasks.map((task, index) => (
              <TaskItem
                key={task.id}
                projectId={projectId}
                task={task}
                onToggle={() => handleToggle(index)}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
