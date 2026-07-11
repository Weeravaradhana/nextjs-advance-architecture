"use client";

export default function DashboardError({ error, reset }: { error: Error; reset: () => void }) {
    return (
        <div className="p-6 m-6 border-2 border-red-500 rounded-xl bg-red-50 text-center">
            <h2 className="text-xl font-bold text-red-700">පද්ධතියේ දෝෂයක් පවතී!</h2>
            <p className="text-gray-600 my-2">{error.message}</p>

            <button
                onClick={() => reset()}
                className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg"
            >
                නැවත උත්සාහ කරන්න
            </button>
        </div>
    );
}