function ProfileCard({ name, designation, image, bio }) {
    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 duration-300">
            <img
                src={image}
                alt={name}
                className="w-full h-60 object-cover"
            />

            <div className="p-5">
                <h2 className="text-xl font-bold">
                    {name}
                </h2>

                <p className="text-blue-600 font-medium mt-1">
                    {designation}
                </p>

                <p className="text-gray-600 mt-3">
                    {bio}
                </p>
            </div>
        </div>
    );
}

export default ProfileCard;