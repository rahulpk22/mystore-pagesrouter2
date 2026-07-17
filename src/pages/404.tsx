

import Link from "next/link";

export default function NotFound() {

  return (

    <div className="text-center py-20">

      <h1 className="text-6xl font-bold">

        404

      </h1>

      <p className="mt-5">

        Page Not Found

      </p>

      <Link
        href="/"
        className="
        inline-block
        mt-6
        bg-blue-600
        text-white
        px-6
        py-3
        rounded
        "
      >
        Go Home
      </Link>

    </div>

  );

}