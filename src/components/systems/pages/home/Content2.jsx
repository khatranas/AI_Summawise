import featuresData from '../../../../data/features-data'

export const Content2 = () => {
    return (
        <div className="bg-neutral-100 py-20 px-6">
            <div className="container mx-auto grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {featuresData.map(({ title, description, icon }) => (
                    <div
                        key={title}
                        className="shadow-lg p-8 bg-white rounded-xl text-center transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-transparent hover:border-primaryColor hover:dark:border-primaryDark"
                    >
                        <img src={icon} alt={title} className="w-16 h-16 mb-4 mx-auto" />
                        <h3 className="text-xl font-bold text-gray-800 mb-3">{title}</h3>
                        <p className="text-gray-600">{description}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}
