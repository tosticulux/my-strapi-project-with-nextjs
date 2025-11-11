export default function AuthLayout({
    children,
}: {
    readonly children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen flex-col justify-center bg-gray-100 py-12 sm:px-6 lg:px-8">
            
                {children}
    
        </div>
    );
}