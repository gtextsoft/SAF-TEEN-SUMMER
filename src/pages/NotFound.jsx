import Button from '@/components/ui/Button'

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center bg-brand-950 px-5 text-center">
      <div>
        <p className="font-display text-6xl font-extrabold text-accent-500 sm:text-8xl">
          404
        </p>
        <h1 className="mt-6 text-2xl font-bold text-white sm:text-3xl">
          That page isn&rsquo;t here.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-brand-300">
          The link may be out of date. Everything about the programme lives on
          the home page.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button to="/" size="lg">
            Back to home
          </Button>
          <Button to="/register" variant="ghostLight" size="lg">
            Register
          </Button>
        </div>
      </div>
    </div>
  )
}
