
export default function Footer(){
  return (
    <footer className="bg-panel py-10 mt-20">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-purple-600 rounded flex items-center justify-center">
              <span className="text-white font-bold">Z</span>
            </div>
            <span className="font-semibold">ZYXEN</span>
          </div>
          <p className="text-muted text-sm mt-4">ZYXEN - Where Intelligent Software Meets Elegant Engineering</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Quick Links</h4>
          <ul className="text-sm text-muted space-y-2">
            <li>About</li>
            <li>Privacy policy</li>
            <li>Help center</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Pages</h4>
          <ul className="text-sm text-muted space-y-2">
            <li>Home</li>
            <li>About</li>
            <li>Work</li>
            <li>Contact Us</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Social Media</h4>
          <ul className="text-sm text-muted space-y-2">
            <li>Instagram</li>
            <li>Twitter</li>
            <li>Linked In</li>
            <li>Facebook</li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
