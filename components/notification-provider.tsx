"use client"

import type React from "react"
import { createContext, useContext, useState, useCallback } from "react"
import { X, CheckCircle, AlertCircle, Info, Upload, Copy } from "lucide-react"

interface Notification {
  id: string
  type: "success" | "error" | "info" | "uploading" | "copied"
  title: string
  message?: string
  duration?: number
}

interface NotificationContextType {
  notifications: Notification[]
  addNotification: (notification: Omit<Notification, "id">) => void
  removeNotification: (id: string) => void
  showUploadingNotification: (filename: string) => string
  showSuccessNotification: (filename: string, url: string) => void
  showErrorNotification: (filename: string, error: string) => void
  showCopiedNotification: (url: string) => void
  showUploadCountNotification: (count: number) => string
  updateUploadCountNotification: (id: string, count: number) => void
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

export function useNotifications() {
  const context = useContext(NotificationContext)
  if (!context) {
    throw new Error("useNotifications must be used within a NotificationProvider")
  }
  return context
}

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([])

  const addNotification = useCallback((notification: Omit<Notification, "id">) => {
    const id = Math.random().toString(36).substr(2, 9)
    const newNotification = { ...notification, id }

    setNotifications((prev) => [...prev, newNotification])

    if (notification.duration !== 0) {
      setTimeout(() => {
        removeNotification(id)
      }, notification.duration || 5000)
    }

    return id
  }, [])

  const removeNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }, [])

  const showUploadingNotification = useCallback(
    (filename: string) => {
      return addNotification({
        type: "uploading",
        title: "Uploading Image",
        message: `Uploading ${filename}...`,
        duration: 0, // Don't auto-remove
      })
    },
    [addNotification],
  )

  const showSuccessNotification = useCallback(
    (filename: string, url: string) => {
      addNotification({
        type: "success",
        title: "Upload Successful!",
        message: `${filename} has been uploaded successfully`,
        duration: 4000,
      })
    },
    [addNotification],
  )

  const showErrorNotification = useCallback(
    (filename: string, error: string) => {
      addNotification({
        type: "error",
        title: "Upload Failed",
        message: `Failed to upload ${filename}: ${error}`,
        duration: 6000,
      })
    },
    [addNotification],
  )

  const showCopiedNotification = useCallback(
    (url: string) => {
      addNotification({
        type: "copied",
        title: "URL Copied!",
        message: "Image URL has been copied to clipboard",
        duration: 2000,
      })
    },
    [addNotification],
  )

  const showUploadCountNotification = useCallback(
    (count: number) => {
      const title = count === 1 ? "Image uploading" : `${count} images uploading...`
      return addNotification({
        type: "uploading",
        title,
        message: "Please wait while we process your files",
        duration: 0, // Don't auto-remove
      })
    },
    [addNotification],
  )

  const updateUploadCountNotification = useCallback((id: string, count: number) => {
    const title = count === 1 ? "Image uploading" : `${count} images uploading...`
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, title, message: "Please wait while we process your files" } : n)),
    )
  }, [])

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        addNotification,
        removeNotification,
        showUploadingNotification,
        showSuccessNotification,
        showErrorNotification,
        showCopiedNotification,
        showUploadCountNotification,
        updateUploadCountNotification,
      }}
    >
      {children}
      <NotificationContainer />
    </NotificationContext.Provider>
  )
}

function NotificationContainer() {
  const { notifications, removeNotification } = useNotifications()

  return (
    <div className="fixed top-4 right-4 z-[9999] space-y-2 max-w-sm">
      {notifications.map((notification) => (
        <NotificationItem
          key={notification.id}
          notification={notification}
          onRemove={() => removeNotification(notification.id)}
        />
      ))}
    </div>
  )
}

function NotificationItem({
  notification,
  onRemove,
}: {
  notification: Notification
  onRemove: () => void
}) {
  const getIcon = () => {
    switch (notification.type) {
      case "success":
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case "error":
        return <AlertCircle className="w-5 h-5 text-red-500" />
      case "uploading":
        return <Upload className="w-5 h-5 text-blue-500 animate-bounce" />
      case "copied":
        return <Copy className="w-5 h-5 text-purple-500" />
      default:
        return <Info className="w-5 h-5 text-blue-500" />
    }
  }

  const getBgColor = () => {
    switch (notification.type) {
      case "success":
        return "bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800"
      case "error":
        return "bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800"
      case "uploading":
        return "bg-blue-50 border-blue-200 dark:bg-blue-900/20 dark:border-blue-800"
      case "copied":
        return "bg-purple-50 border-purple-200 dark:bg-purple-900/20 dark:border-purple-800"
      default:
        return "bg-gray-50 border-gray-200 dark:bg-gray-900/20 dark:border-gray-800"
    }
  }

  return (
    <div
      className={`
        ${getBgColor()}
        border rounded-lg p-4 shadow-lg backdrop-blur-sm
        transform transition-all duration-300 ease-in-out
        animate-slide-in-right hover:scale-105
        relative overflow-hidden
      `}
    >
      {notification.type === "uploading" && (
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 to-cyan-400/10 animate-pulse" />
      )}

      <div className="flex items-start space-x-3 relative z-10">
        <div className="flex-shrink-0 mt-0.5">{getIcon()}</div>

        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{notification.title}</p>
          {notification.message && (
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 break-words">{notification.message}</p>
          )}
        </div>

        <button
          onClick={onRemove}
          className="flex-shrink-0 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {notification.type === "uploading" && (
        <div className="mt-3 relative z-10">
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
            <div className="bg-blue-500 h-1.5 rounded-full animate-progress-bar"></div>
          </div>
        </div>
      )}
    </div>
  )
}
