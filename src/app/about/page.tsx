export default function About() {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About Mall Online Romania
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're revolutionizing the shopping experience in Romania by bringing together the best of digital and physical retail.
          </p>
        </div>

        <div className="prose prose-lg max-w-none">
          <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-600 mb-6">
              To create a seamless, innovative shopping platform that connects Romanian consumers with their favorite brands and stores, 
              while supporting local businesses and fostering economic growth in our communities.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h2>
            <p className="text-gray-600 mb-6">
              To become Romania's leading digital mall platform, setting the standard for online shopping experiences 
              and becoming the go-to destination for both consumers and retailers.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Innovation</h3>
                <p className="text-gray-600">Continuously improving our platform with cutting-edge technology and user experience design.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Community</h3>
                <p className="text-gray-600">Building strong relationships between shoppers, retailers, and local communities.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Trust</h3>
                <p className="text-gray-600">Ensuring secure transactions and transparent business practices.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Excellence</h3>
                <p className="text-gray-600">Delivering exceptional service and maintaining the highest quality standards.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
