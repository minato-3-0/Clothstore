export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800">
      <div className="container-page py-8 text-sm text-gray-500">
        <div className="flex flex-col md:flex-row justify-between gap-6">
          <div>
            <div className="text-gray-900 dark:text-gray-100 font-semibold">ClothStore</div>
            <div>Modern apparel for everyone</div>
          </div>
          <div className="flex gap-8">
            <div>
              <div className="font-medium text-gray-900 dark:text-gray-100">Shop</div>
              <ul className="mt-2 space-y-1">
                <li>Men</li>
                <li>Women</li>
                <li>Kids</li>
              </ul>
            </div>
            <div>
              <div className="font-medium text-gray-900 dark:text-gray-100">Support</div>
              <ul className="mt-2 space-y-1">
                <li>FAQ</li>
                <li>Returns</li>
                <li>Contact</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8">© 2025 ClothStore</div>
      </div>
    </footer>
  );
}