export const Footer = () => {
    return (
        <footer className="bg-transparent backdrop-blur-md border-t-2 border-orange-400 text-gray-800 py-8">
            <div className="container mx-auto text-center">
                <div className="mb-4">
                    <h3 className="font-bold text-orange-600">
                        Mahayogi Gorakhnath University Gorakhpur
                    </h3>
                    <p className="text-sm text-gray-700">
                        Arogyadham, Balapar Road, Sonbarsa, Gorakhpur-273007, Uttar Pradesh
                    </p>
                </div>
                <p className="text-sm">
                    For more information on Indian Knowledge Systems, visit the official{' '}
                    <a
                        href="https://iksindia.org/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-orange-500 font-semibold hover:underline"
                    >
                        IKS India Website
                    </a>.
                </p>
                <p className="text-xs text-gray-700 mt-4">
                    © {new Date().getFullYear()} IKS Center, MGUG. All Rights Reserved.
                </p>
            </div>
        </footer>
    );
};
