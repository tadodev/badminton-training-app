export const Badge = ({ category }) => {
    const styles = {
        power: 'bg-red-100 text-red-700',
        cardio: 'bg-orange-100 text-orange-700',
        strength: 'bg-purple-100 text-purple-700',
        agility: 'bg-yellow-100 text-yellow-700',
        technique: 'bg-blue-100 text-blue-700',
        footwork: 'bg-green-100 text-green-700',
        core: 'bg-teal-100 text-teal-700',
        flexibility: 'bg-pink-100 text-pink-700',
        recovery: 'bg-gray-100 text-gray-700',
        warmup: 'bg-amber-100 text-amber-700',
        match: 'bg-emerald-100 text-emerald-700'
    };

    return (
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${styles[category]}`}>
            {category.toUpperCase()}
        </span>
    );
};
