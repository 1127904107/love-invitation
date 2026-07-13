export default function Envelope({
  onOpen,
}: {
  onOpen: () => void;
}) {
  return (
    <div className="bg-white p-10 rounded-3xl shadow-xl text-center">
      <h1 className="text-5xl mb-5">💌</h1>

      <h1 className="text-3xl font-bold text-pink-600">
        尕陌一 ❤️
      </h1>

      <p className="mt-4 text-gray-600">
        下个礼拜你有空吗？
      </p>
      <p className="text-gray-600">
        下个礼拜你有空吗~
      </p>

      <button
        onClick={() => {
          alert('不见不散！💖');
          onOpen();
        }}
        className="mt-6 px-6 py-3 bg-pink-500 text-white rounded-xl"
        style={{ cursor: 'pointer' }}
      >
        我可太有空了
      </button>
    </div>
  );
}