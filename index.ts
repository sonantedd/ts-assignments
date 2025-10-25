// Задание 1:
interface ApiResponse<T> {
    data: T;
    status: number;
    message?: string;
    error: string | null;
}

interface User {
    id: number;
    name: string;
    email?: string;
    address: {
        city: string;
        street?: string;
    };
}

const user: ApiResponse<User> = {
    data: {
        id: 1,
        name: "Andrey",
        address: {
            city: "Moscow",
        },
    },
    status: 200,
    error: null,
};

// Задание 2:
type Product = {
    id: number;
    title: string;
    price: number;
};

type DiscountedProduct = Product & {
    discount: number;
};

const product: DiscountedProduct = {
    id: 1,
    title: "Бутерброд с хлебом",
    price: 99,
    discount: 20,
};

// Задание 3:
function wrap<T>(value: T) {
    return { value };
}
