export function personUpdate(data) {
    if (data.gender === 'female' && data.hasOwnProperty('age')) {
        delete data.age;
    } else if (data.gender === 'male' && !data.hasOwnProperty('income')) {
        data.income = 100000;
    }
    return data;
}

export function objectFieldsList(obj1, obj2, obj3) {
    const keys = [
        ...Object.keys(obj1),
        ...Object.keys(obj2),
        ...Object.keys(obj3),
    ];

    return [...new Set(keys)].sort();
}

export function objectClone(obj, count) {
    const clones = [];

    for (let i = 0; i < count; i++) {
        const clone = JSON.parse(JSON.stringify(obj));
        clone.id = i;
        clones.push(clone);
    }

    return clones;
}
