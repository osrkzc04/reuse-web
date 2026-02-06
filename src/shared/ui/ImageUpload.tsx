import { useState, useRef } from 'react'
import { Upload, X, Image as ImageIcon } from 'lucide-react'

interface ImageUploadProps {
  maxImages?: number
  onImagesChange: (files: File[]) => void
  error?: string
}

export function ImageUpload({ maxImages = 5, onImagesChange, error }: ImageUploadProps) {
  const [previews, setPreviews] = useState<string[]>([])
  const [files, setFiles] = useState<File[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || [])

    // Validar cantidad máxima
    if (files.length + selectedFiles.length > maxImages) {
      alert(`Máximo ${maxImages} imágenes permitidas`)
      return
    }

    // Validar tipo de archivo
    const validFiles = selectedFiles.filter((file) => {
      if (!file.type.startsWith('image/')) {
        alert(`${file.name} no es una imagen válida`)
        return false
      }
      return true
    })

    // Validar tamaño (5MB)
    const sizedFiles = validFiles.filter((file) => {
      if (file.size > 5 * 1024 * 1024) {
        alert(`${file.name} es muy grande. Máximo 5MB`)
        return false
      }
      return true
    })

    // Generar previews
    const newPreviews: string[] = []
    sizedFiles.forEach((file) => {
      const reader = new FileReader()
      reader.onloadend = () => {
        newPreviews.push(reader.result as string)
        if (newPreviews.length === sizedFiles.length) {
          setPreviews([...previews, ...newPreviews])
        }
      }
      reader.readAsDataURL(file)
    })

    const newFiles = [...files, ...sizedFiles]
    setFiles(newFiles)
    onImagesChange(newFiles)
  }

  const handleRemove = (index: number) => {
    const newFiles = files.filter((_, i) => i !== index)
    const newPreviews = previews.filter((_, i) => i !== index)
    setFiles(newFiles)
    setPreviews(newPreviews)
    onImagesChange(newFiles)
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          Fotos del objeto
          <span className="text-text-tertiary ml-2">
            (Opcional - Máximo {maxImages})
          </span>
        </label>

        {previews.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
            {previews.map((preview, index) => (
              <div key={index} className="relative group aspect-square rounded-lg overflow-hidden bg-surface-secondary">
                <img src={preview} alt={`Preview ${index + 1}`} className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => handleRemove(index)}
                  className="absolute top-2 right-2 p-1 bg-surface-primary/80 backdrop-blur-sm rounded-full hover:bg-surface-primary transition-colors opacity-0 group-hover:opacity-100"
                >
                  <X className="w-4 h-4 text-text-primary" />
                </button>
                {index === 0 && (
                  <div className="absolute bottom-2 left-2 px-2 py-1 bg-primary-default text-white text-xs rounded-full">
                    Principal
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {files.length < maxImages && (
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileSelect}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full border-2 border-dashed border-border-default rounded-lg p-8 hover:border-primary-default hover:bg-primary-default/5 transition-colors"
            >
              <div className="flex flex-col items-center gap-3 text-text-secondary">
                {previews.length === 0 ? (
                  <>
                    <ImageIcon className="w-12 h-12" />
                    <div className="text-center">
                      <p className="font-medium text-text-primary">Sube fotos de tu objeto</p>
                      <p className="text-sm mt-1">PNG, JPG, GIF, WEBP hasta 5MB</p>
                    </div>
                  </>
                ) : (
                  <>
                    <Upload className="w-8 h-8" />
                    <p className="font-medium text-text-primary">Agregar más fotos</p>
                  </>
                )}
              </div>
            </button>
          </div>
        )}

        {error && <p className="text-sm text-state-error mt-2">{error}</p>}

        <p className="text-xs text-text-tertiary mt-2">
          La primera imagen será la principal. Puedes subir hasta {maxImages} fotos.
        </p>
      </div>
    </div>
  )
}
