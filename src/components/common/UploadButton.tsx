import { useRef } from 'react';

const MAX_FILE_SIZE = 20 * 1024 * 1024; // 20 MB

interface UploadButtonProps {
  onUpload: (dataUrl: string, width: number, height: number, fileSize: number) => void;
  onError: (message: string) => void;
}

export function UploadButton({ onUpload, onError }: UploadButtonProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleClick() {
    inputRef.current?.click();
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'image/jpeg') {
      onError('Solo se aceptan archivos JPG.');
      resetInput();
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      onError('El archivo excede el límite de 20 MB.');
      resetInput();
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const img = new Image();
      img.onload = () => {
        onUpload(dataUrl, img.width, img.height, file.size);
      };
      img.onerror = () => {
        onError('No se pudo cargar la imagen. Verifica que sea un JPG válido.');
      };
      img.src = dataUrl;
    };
    reader.onerror = () => {
      onError('Error al leer el archivo.');
    };
    reader.readAsDataURL(file);
    resetInput();
  }

  function resetInput() {
    if (inputRef.current) inputRef.current.value = '';
  }

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg"
        onChange={handleChange}
        style={{ display: 'none' }}
        aria-label="Subir plano JPG"
      />
      <button onClick={handleClick} aria-label="Subir plano">
        Subir plano
      </button>
    </>
  );
}
