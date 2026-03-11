import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import PrimaryButton from "@/Components/PrimaryButton";
import TextInput from "@/Components/TextInput";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm } from "@inertiajs/react";
import { useState } from "react";

export default function Create({ product }) {
    // This hook manages the state for us!
    const { data, setData, post, patch, processing, errors } = useForm({
        name: "",
        description: "",
        price: "",
        stock_quantity: "",
    });

    useState(() => {
        if (product) {
            setData("name", product.name);
            setData("description", product.description);
            setData("price", product.price);
            setData("stock_quantity", product.stock_quantity);
        }
    }, [product]);

    const submit = (e) => {
        e.preventDefault();

        if (product) {
            patch(route("products.update", product.id));
            return;
        }

        // This hits the 'store' method in our ProductController
        post(route("products.store"));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Products
                </h2>
            }
        >
            <Head title="Products" />

            <div className="py-12">
                <div className="max-w-3xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white p-6 shadow sm:rounded-lg">
                        <form onSubmit={submit} className="space-y-6">
                            <div>
                                <InputLabel
                                    htmlFor="name"
                                    value="Product Name"
                                />
                                <TextInput
                                    id="name"
                                    className="mt-1 block w-full"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData("name", e.target.value)
                                    }
                                    required
                                />
                                <InputError
                                    message={errors.name}
                                    className="mt-2"
                                />
                            </div>

                            <div>
                                <InputLabel htmlFor="price" value="Price" />
                                <TextInput
                                    id="price"
                                    type="number"
                                    step="0.01"
                                    className="mt-1 block w-full"
                                    value={data.price}
                                    onChange={(e) =>
                                        setData("price", e.target.value)
                                    }
                                    required
                                />
                                <InputError
                                    message={errors.price}
                                    className="mt-2"
                                />
                            </div>

                            <div>
                                <InputLabel
                                    htmlFor="stock"
                                    value="Stock Quantity"
                                />
                                <TextInput
                                    id="stock"
                                    type="number"
                                    className="mt-1 block w-full"
                                    value={data.stock_quantity}
                                    onChange={(e) =>
                                        setData(
                                            "stock_quantity",
                                            e.target.value,
                                        )
                                    }
                                    required
                                />
                                <InputError
                                    message={errors.stock_quantity}
                                    className="mt-2"
                                />
                            </div>

                            <div className="flex items-center gap-4">
                                <PrimaryButton disabled={processing}>
                                    Save Product
                                </PrimaryButton>
                                {processing && (
                                    <span className="text-sm text-gray-600">
                                        Saving...
                                    </span>
                                )}
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
