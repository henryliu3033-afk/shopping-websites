import { useCart } from "../cart/cartProvider";

export function CartPage() {
  const { items, removeFromCart, incQty, decQty, clearCart } = useCart();
  const total = items.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );
  function handleClear() {
    const ok = window.confirm("真的要清空嗎？");
    if (ok) {
      clearCart();
    }
  }

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-8 text-center">
        <h2 className="text-xl font-semibold mb-4">購物車是空的哦</h2>
        <p className=" text-gray-500">快去挑選喜歡的商品吧</p>
      </div>
    );
  }
  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-6">購物車</h1>

      <div className="flex flex-col gap-6">
        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-4 border-b pb-4">
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-20 h-20 object-contain bg-gray-100 rounded"
            />

            <div className="flex-1">
              <h3 className="font-medium">{item.title}</h3>
              <p className="text-sm text-gray-500">${item.price}</p>
            </div>

            <div className="font-semibold flex items-center gap-3 ">
              <button
                onClick={() => incQty(item.id)}
                className="text-xl cursor-pointer   "
              >
                +
              </button>
              x {item.quantity}
              <button
                onClick={() => decQty(item.id)}
                className="text-xl cursor-pointer text-red-600"
              >
                -
              </button>
            </div>

            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-500 text-sm hover:underline cursor-pointer"
            >
              移除
            </button>
          </div>
        ))}
      </div>
      <div className="flex justify-center items-center mt-8 gap-6">
        <button
          onClick={handleClear}
          className="text-sm text-red-500 hover:underline cursor-pointer"
        >
          清空購物車
        </button>
        <div className="text-lg font-semibold">
          總金額:<span className="text-2xl">${total.toFixed(2)}</span>
        </div>
        <button className="bg-black text-white px-6 py-3 rounded-lg">
          結賬
        </button>
      </div>
    </div>
  );
}
