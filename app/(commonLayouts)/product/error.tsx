"use client"

const error = ({ error, reset }:
    {
        error: Error & { digest?: string },
        reset: () => void

    }
) => {
    return (
        <div>
            <p className='text-red-500 text-center'>something went wrong</p>
            <p className='text-red-500 text-center'>{error?.message}</p>
            <div className="text-center">
                <button onClick={() => reset()} className="btn bg-red-700 text-white">Try Again</button>

            </div>
        </div>
    );
};

export default error;