
// Componente para mostrar errores de formulario
export function FormError({ error }: { error?: string[] }) {
    
    if (!error) {
        return null;
    }

    return error.map((err, index) => (
        <div key={index} className="text-xs text-pink-500 italic mt-1 py-2">
            {err}
        </div>
        
    ))
}