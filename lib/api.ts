export interface ImageUploadResponse {
  data: {
    id: string
    title: string
    url_viewer: string
    url: string
    display_url: string
    width: string
    height: string
    size: string
    time: string
    expiration: string
    image: {
      filename: string
      name: string
      mime: string
      extension: string
      url: string
    }
    thumb: {
      filename: string
      name: string
      mime: string
      extension: string
      url: string
    }
    medium: {
      filename: string
      name: string
      mime: string
      extension: string
      url: string
    }
    delete_url: string
  }
  success: boolean
  status: number
}

export interface UploadProgress {
  id: string
  file: File
  progress: number
  status: "uploading" | "completed" | "error"
  result?: ImageUploadResponse
  error?: string
}

const API_KEY = "3ee56b707e39804a444bf7dbb08599ee"
const API_URL = "https://api.imgbb.com/1/upload"

export async function uploadImage(file: File, onProgress?: (progress: number) => void): Promise<ImageUploadResponse> {
  return new Promise((resolve, reject) => {
    const formData = new FormData()
    formData.append("image", file)

    const xhr = new XMLHttpRequest()

    xhr.upload.addEventListener("progress", (event) => {
      if (event.lengthComputable && onProgress) {
        const progress = Math.round((event.loaded / event.total) * 100)
        onProgress(progress)
      }
    })

    xhr.addEventListener("load", () => {
      if (xhr.status === 200) {
        try {
          const response = JSON.parse(xhr.responseText)
          resolve(response)
        } catch (error) {
          reject(new Error("Failed to parse response"))
        }
      } else {
        reject(new Error(`Upload failed with status ${xhr.status}`))
      }
    })

    xhr.addEventListener("error", () => {
      reject(new Error("Upload failed"))
    })

    xhr.open("POST", `${API_URL}?key=${API_KEY}`)
    xhr.send(formData)
  })
}

export function generateUploadId(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
}
