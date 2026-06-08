export default function ErrorMessage({ errorMessage }: { errorMessage: string }) {
    return (
        <div>
            {errorMessage && (
                <div className="bg-red-200 p-4 my-2 text-red-800 font-semibold
                             self-start animate-[fadeIn_1s_ease-out]">
                    <p>{errorMessage}</p>
                </div>
            )}
        </div>
    )
}