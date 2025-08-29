/**
 * Test Page - Minimal version to diagnose issues
 */

export default function TestPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <h1 className="text-4xl font-bold mb-4">MONK CLI Test Page</h1>
      <p className="text-lg text-slate-300 mb-8">
        If you can see this page, the basic Next.js setup is working correctly.
      </p>
      
      <div className="space-y-4">
        <div className="p-4 bg-slate-800 rounded-lg">
          <h2 className="text-xl font-semibold mb-2">✅ Next.js Working</h2>
          <p className="text-slate-300">React components are rendering correctly.</p>
        </div>
        
        <div className="p-4 bg-slate-800 rounded-lg">
          <h2 className="text-xl font-semibold mb-2">✅ Tailwind CSS Working</h2>
          <p className="text-slate-300">Styles are applying correctly.</p>
        </div>
        
        <div className="p-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg">
          <h2 className="text-xl font-semibold mb-2">✅ Gradients Working</h2>
          <p>Complex CSS features are working.</p>
        </div>
      </div>
      
      <div className="mt-8">
        <a 
          href="/" 
          className="inline-flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-lg transition-colors"
        >
          ← Back to Main Site
        </a>
      </div>
    </div>
  );
}