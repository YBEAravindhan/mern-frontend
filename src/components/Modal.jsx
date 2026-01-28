const Modal = ({ children, isOpen, onClose, title }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="relative w-full max-w-2xl h-[70vh] bg-white rounded-lg shadow-lg flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b">
          <h3 className="text-lg font-medium text-gray-900">
            {title}
          </h3>

          <button onClick={onClose} className="text-gray-500 hover:bg-gray-200 hover:text-gray-900 bg-transparent rounded-lg text-sm w-8 h-8 inline-flex justify-center items-center dark:hover:bg-gra-600 dark:hover:text-white cursor-pointer">
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 p-5 space-y-4">
          {children}
        </div>

      </div>
    </div>
  );
};

export default Modal;
