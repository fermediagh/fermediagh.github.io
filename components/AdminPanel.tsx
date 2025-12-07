
import React, { useState, useRef } from 'react';
import { X, Plus, Trash2, Edit2, Upload, Save, ArrowLeft, Lock, Image as ImageIcon, FileText, Server } from 'lucide-react';
import { Project, AdminPanelProps } from '../types';

const CATEGORIES = [
  'Photography',
  'Photo Manipulation',
  'Graphic Design',
  'Animations',
  'AI Content',
  'Your Proposal'
];

type AdminTab = 'projects' | 'config' | 'copy' | 'hosting';

const AdminPanel: React.FC<AdminPanelProps> = ({ 
  isOpen, 
  onClose, 
  projects, 
  setProjects,
  logoUrl,
  setLogoUrl,
  siteContent,
  setSiteContent
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('projects');
  const [editingProject, setEditingProject] = useState<Partial<Project> | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  // Simple authentication
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin') {
      setIsAuthenticated(true);
    } else {
      alert('Incorrect password. Try "admin"');
    }
  };

  // Delete project
  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      const updated = projects.filter(p => p.id !== id);
      setProjects(updated);
      localStorage.setItem('fermediagh_projects', JSON.stringify(updated));
    }
  };

  // Save (Create or Update)
  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject?.title) return;

    let updatedProjects = [...projects];
    
    if (editingProject.id) {
      // Update existing
      updatedProjects = updatedProjects.map(p => 
        p.id === editingProject.id ? editingProject as Project : p
      );
    } else {
      // Create new
      const newProject: Project = {
        ...editingProject as Project,
        id: Date.now().toString(),
      };
      updatedProjects.push(newProject);
    }

    setProjects(updatedProjects);
    localStorage.setItem('fermediagh_projects', JSON.stringify(updatedProjects));
    setEditingProject(null);
  };

  const handleSaveContent = (e: React.FormEvent) => {
    e.preventDefault();
    setSiteContent(siteContent);
    alert('Site content updated successfully!');
  };

  // Image Upload Handler
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const isVideo = file.type.startsWith('video/');
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditingProject(prev => ({
          ...prev,
          imageUrl: reader.result as string,
          mediaType: isVideo ? 'video' : 'image'
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Logo Upload Handler
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-sm overflow-y-auto">
      <div className="min-h-screen p-6 md:p-12">
        {/* Header */}
        <div className="flex justify-between items-center mb-8 max-w-6xl mx-auto border-b border-white/10 pb-6">
          <div className="flex items-center gap-3">
             <div className="bg-primary/20 p-2 rounded-lg text-primary">
               <Lock size={24} />
             </div>
             <h2 className="text-2xl font-display font-bold">Admin Control Panel</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Login View */}
        {!isAuthenticated ? (
          <div className="max-w-md mx-auto mt-20 p-8 bg-surface border border-white/10 rounded-xl">
            <h3 className="text-xl font-bold mb-4">Authenticate</h3>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Password</label>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-background border border-white/10 rounded p-3 text-white focus:border-primary focus:outline-none"
                  placeholder="Enter access code..."
                />
              </div>
              <button className="w-full bg-white text-black font-bold py-3 rounded hover:bg-primary hover:text-white transition-colors">
                Access Dashboard
              </button>
              <p className="text-xs text-gray-500 text-center">Hint: The password is 'admin'</p>
            </form>
          </div>
        ) : (
          <div className="max-w-6xl mx-auto space-y-8">
            
            {/* Navigation Tabs */}
            {!editingProject && (
              <div className="flex gap-4 border-b border-white/10 pb-4 overflow-x-auto">
                <button 
                  onClick={() => setActiveTab('projects')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${activeTab === 'projects' ? 'bg-white text-black' : 'text-gray-400 hover:text-white'}`}
                >
                  Projects
                </button>
                <button 
                  onClick={() => setActiveTab('copy')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${activeTab === 'copy' ? 'bg-white text-black' : 'text-gray-400 hover:text-white'}`}
                >
                  Site Copy
                </button>
                <button 
                  onClick={() => setActiveTab('config')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${activeTab === 'config' ? 'bg-white text-black' : 'text-gray-400 hover:text-white'}`}
                >
                  Configuration
                </button>
                <button 
                  onClick={() => setActiveTab('hosting')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${activeTab === 'hosting' ? 'bg-white text-black' : 'text-gray-400 hover:text-white'}`}
                >
                  Hosting
                </button>
              </div>
            )}

            {/* Hosting Tab */}
            {activeTab === 'hosting' && !editingProject && (
               <div className="bg-surface border border-white/5 rounded-xl p-6 animate-fade-in">
                 <h3 className="text-xl font-bold text-gray-200 mb-6 flex items-center gap-2">
                   <Server size={20} /> Hosting & Deployment
                 </h3>
                 <div className="space-y-6 max-w-3xl">
                   <div className="p-4 bg-background border border-white/10 rounded-lg">
                     <p className="text-gray-300 mb-2">
                       This website is a static React application. It can be hosted on any modern platform, but <strong>Firebase Hosting</strong> (Google) is recommended for speed and reliability.
                     </p>
                   </div>
                   
                   <div className="space-y-4">
                     <h4 className="text-primary font-bold uppercase text-sm tracking-wider">Quick Deployment Guide</h4>
                     
                     <div className="flex gap-4 items-start">
                       <span className="flex-shrink-0 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-bold text-sm">1</span>
                       <div>
                         <p className="font-bold mb-1">Install Tools</p>
                         <code className="text-xs bg-black p-2 rounded block text-green-400 font-mono">npm install -g firebase-tools</code>
                       </div>
                     </div>

                     <div className="flex gap-4 items-start">
                       <span className="flex-shrink-0 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-bold text-sm">2</span>
                       <div>
                         <p className="font-bold mb-1">Login to Google</p>
                         <code className="text-xs bg-black p-2 rounded block text-green-400 font-mono">firebase login</code>
                       </div>
                     </div>

                     <div className="flex gap-4 items-start">
                       <span className="flex-shrink-0 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-bold text-sm">3</span>
                       <div>
                         <p className="font-bold mb-1">Initialize Project</p>
                         <p className="text-sm text-gray-400 mb-2">Run this in your project folder. Select 'Hosting' and choose 'dist' (or 'build') as your public directory.</p>
                         <code className="text-xs bg-black p-2 rounded block text-green-400 font-mono">firebase init</code>
                       </div>
                     </div>

                     <div className="flex gap-4 items-start">
                       <span className="flex-shrink-0 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-bold text-sm">4</span>
                       <div>
                         <p className="font-bold mb-1">Deploy</p>
                         <code className="text-xs bg-black p-2 rounded block text-green-400 font-mono">npm run build && firebase deploy</code>
                       </div>
                     </div>
                   </div>
                 </div>
               </div>
            )}

            {/* Config Tab */}
            {activeTab === 'config' && !editingProject && (
              <div className="bg-surface border border-white/5 rounded-xl p-6 animate-fade-in">
                <h3 className="text-xl font-bold text-gray-200 mb-4 flex items-center gap-2">
                  <ImageIcon size={20} /> Site Configuration
                </h3>
                <div className="flex flex-col md:flex-row gap-6 items-start">
                  <div className="flex-shrink-0">
                    <p className="text-sm text-gray-400 mb-2">Current Logo</p>
                    <div className="w-48 h-24 border border-white/10 rounded-lg flex items-center justify-center bg-black/50 p-4">
                      {logoUrl ? (
                        <img src={logoUrl} alt="Current Logo" className="max-w-full max-h-full object-contain" />
                      ) : (
                        <span className="text-gray-500 text-sm">Default Text</span>
                      )}
                    </div>
                  </div>
                  <div className="flex-grow">
                    <p className="text-sm font-medium text-white mb-2">Upload New Logo</p>
                    <p className="text-xs text-gray-400 mb-4">Recommended height: 48px. Supported formats: PNG, JPG, SVG.</p>
                    <div className="flex gap-3">
                      <button 
                        onClick={() => logoInputRef.current?.click()}
                        className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded font-medium transition-colors flex items-center gap-2"
                      >
                        <Upload size={16} /> Select File
                      </button>
                      {logoUrl && (
                        <button 
                          onClick={() => setLogoUrl(null)}
                          className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded font-medium transition-colors flex items-center gap-2"
                        >
                          <Trash2 size={16} /> Reset
                        </button>
                      )}
                    </div>
                    <input 
                      type="file" 
                      ref={logoInputRef}
                      onChange={handleLogoUpload}
                      className="hidden"
                      accept="image/*"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Site Copy Tab */}
            {activeTab === 'copy' && !editingProject && (
              <div className="bg-surface border border-white/5 rounded-xl p-6 animate-fade-in">
                <h3 className="text-xl font-bold text-gray-200 mb-6 flex items-center gap-2">
                  <FileText size={20} /> Edit Site Text
                </h3>
                <form onSubmit={handleSaveContent} className="grid gap-8">
                  
                  {/* Hero Section */}
                  <div className="space-y-4 border-b border-white/10 pb-8">
                    <h4 className="text-primary font-bold uppercase text-sm tracking-wider">Hero Section</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="md:col-span-2">
                        <label className="block text-sm text-gray-400 mb-1">Headline (HTML Allowed)</label>
                        <input 
                          type="text" 
                          value={siteContent.heroHeadline}
                          onChange={e => setSiteContent({...siteContent, heroHeadline: e.target.value})}
                          className="w-full bg-background border border-white/10 rounded p-3 text-white focus:border-primary focus:outline-none font-mono text-sm"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm text-gray-400 mb-1">Sub-headline</label>
                        <textarea 
                          value={siteContent.heroSubheadline}
                          onChange={e => setSiteContent({...siteContent, heroSubheadline: e.target.value})}
                          className="w-full bg-background border border-white/10 rounded p-3 text-white focus:border-primary focus:outline-none"
                          rows={2}
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-gray-400 mb-1">CTA Button Text</label>
                        <input 
                          type="text" 
                          value={siteContent.heroCta}
                          onChange={e => setSiteContent({...siteContent, heroCta: e.target.value})}
                          className="w-full bg-background border border-white/10 rounded p-3 text-white focus:border-primary focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Services Section */}
                  <div className="space-y-4 border-b border-white/10 pb-8">
                    <h4 className="text-primary font-bold uppercase text-sm tracking-wider">Services Intro</h4>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">Section Title</label>
                      <input 
                        type="text" 
                        value={siteContent.servicesTitle}
                        onChange={e => setSiteContent({...siteContent, servicesTitle: e.target.value})}
                        className="w-full bg-background border border-white/10 rounded p-3 text-white focus:border-primary focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">Description</label>
                      <textarea 
                        value={siteContent.servicesDescription}
                        onChange={e => setSiteContent({...siteContent, servicesDescription: e.target.value})}
                        className="w-full bg-background border border-white/10 rounded p-3 text-white focus:border-primary focus:outline-none"
                        rows={3}
                      />
                    </div>
                  </div>

                   {/* Pricing Section */}
                   <div className="space-y-4 border-b border-white/10 pb-8">
                    <h4 className="text-primary font-bold uppercase text-sm tracking-wider">Pricing Section</h4>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">Section Title</label>
                      <input 
                        type="text" 
                        value={siteContent.pricingTitle}
                        onChange={e => setSiteContent({...siteContent, pricingTitle: e.target.value})}
                        className="w-full bg-background border border-white/10 rounded p-3 text-white focus:border-primary focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">Description</label>
                      <textarea 
                        value={siteContent.pricingDescription}
                        onChange={e => setSiteContent({...siteContent, pricingDescription: e.target.value})}
                        className="w-full bg-background border border-white/10 rounded p-3 text-white focus:border-primary focus:outline-none"
                        rows={2}
                      />
                    </div>
                  </div>

                  {/* AI Lab Section */}
                  <div className="space-y-4 border-b border-white/10 pb-8">
                    <h4 className="text-primary font-bold uppercase text-sm tracking-wider">AI Lab Section</h4>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">Section Title</label>
                      <input 
                        type="text" 
                        value={siteContent.aiLabTitle}
                        onChange={e => setSiteContent({...siteContent, aiLabTitle: e.target.value})}
                        className="w-full bg-background border border-white/10 rounded p-3 text-white focus:border-primary focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">Description</label>
                      <textarea 
                        value={siteContent.aiLabDescription}
                        onChange={e => setSiteContent({...siteContent, aiLabDescription: e.target.value})}
                        className="w-full bg-background border border-white/10 rounded p-3 text-white focus:border-primary focus:outline-none"
                        rows={2}
                      />
                    </div>
                  </div>

                  {/* Footer Section */}
                  <div className="space-y-4">
                    <h4 className="text-primary font-bold uppercase text-sm tracking-wider">Footer</h4>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">Footer Title</label>
                      <input 
                        type="text" 
                        value={siteContent.footerTitle}
                        onChange={e => setSiteContent({...siteContent, footerTitle: e.target.value})}
                        className="w-full bg-background border border-white/10 rounded p-3 text-white focus:border-primary focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">Footer Description</label>
                      <textarea 
                        value={siteContent.footerDescription}
                        onChange={e => setSiteContent({...siteContent, footerDescription: e.target.value})}
                        className="w-full bg-background border border-white/10 rounded p-3 text-white focus:border-primary focus:outline-none"
                        rows={2}
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">Contact Email</label>
                      <input 
                        type="text" 
                        value={siteContent.contactEmail}
                        onChange={e => setSiteContent({...siteContent, contactEmail: e.target.value})}
                        className="w-full bg-background border border-white/10 rounded p-3 text-white focus:border-primary focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button 
                      type="submit"
                      className="flex items-center gap-2 bg-white text-black px-8 py-3 rounded font-bold hover:bg-primary hover:text-white transition-colors"
                    >
                      <Save size={18} /> Save Content
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Project List */}
            {activeTab === 'projects' && !editingProject && (
              <>
                <div className="flex justify-between items-center mt-2 mb-6">
                  <h3 className="text-xl font-bold text-gray-200">Portfolio Items ({projects.length})</h3>
                  <button 
                    onClick={() => setEditingProject({ 
                      category: 'Photography', 
                      tags: ['New'],
                      mediaType: 'image',
                      imageUrl: 'https://picsum.photos/seed/new/800/600' // Default placeholder
                    })}
                    className="flex items-center gap-2 bg-primary hover:bg-primary/80 text-white px-4 py-2 rounded font-medium transition-colors"
                  >
                    <Plus size={18} /> Add Project
                  </button>
                </div>

                <div className="grid gap-4">
                  {projects.map(project => (
                    <div key={project.id} className="bg-surface border border-white/5 p-4 rounded-lg flex flex-col md:flex-row gap-4 items-center">
                      <div className="w-20 h-20 bg-black/50 rounded overflow-hidden flex-shrink-0">
                         {project.mediaType === 'video' ? (
                           <video src={project.imageUrl} className="w-full h-full object-cover" muted />
                         ) : (
                           <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover" />
                         )}
                      </div>
                      <div className="flex-grow text-center md:text-left">
                        <h4 className="font-bold text-lg">{project.title}</h4>
                        <p className="text-sm text-gray-400">{project.category} • {project.tags.join(', ')}</p>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => setEditingProject(project)}
                          className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded transition-colors"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button 
                          onClick={() => handleDelete(project.id)}
                          className="p-2 text-red-400 hover:bg-red-400/10 rounded transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
            
            {/* Project Editor Form (Only visible when editingProject is set) */}
            {editingProject && (
              <div className="bg-surface border border-white/10 rounded-xl p-6 md:p-8 animate-fade-in">
                <div className="flex items-center justify-between mb-8">
                   <button 
                    onClick={() => setEditingProject(null)}
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                   >
                     <ArrowLeft size={18} /> Back to List
                   </button>
                   <h3 className="text-xl font-bold">
                     {editingProject.id ? 'Edit Project' : 'New Project'}
                   </h3>
                </div>

                <form onSubmit={handleSaveProject} className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">Project Title</label>
                      <input 
                        type="text" 
                        value={editingProject.title || ''}
                        onChange={e => setEditingProject({...editingProject, title: e.target.value})}
                        className="w-full bg-background border border-white/10 rounded p-3 text-white focus:border-primary focus:outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">Category</label>
                      <select 
                        value={editingProject.category || 'Photography'}
                        onChange={e => setEditingProject({...editingProject, category: e.target.value})}
                        className="w-full bg-background border border-white/10 rounded p-3 text-white focus:border-primary focus:outline-none"
                      >
                        {CATEGORIES.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">Description</label>
                      <textarea 
                        value={editingProject.description || ''}
                        onChange={e => setEditingProject({...editingProject, description: e.target.value})}
                        className="w-full bg-background border border-white/10 rounded p-3 text-white focus:border-primary focus:outline-none min-h-[100px]"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">Tags (comma separated)</label>
                      <input 
                        type="text" 
                        value={editingProject.tags?.join(', ') || ''}
                        onChange={e => setEditingProject({...editingProject, tags: e.target.value.split(',').map(t => t.trim())})}
                        className="w-full bg-background border border-white/10 rounded p-3 text-white focus:border-primary focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">Project Media (Image or Video)</label>
                      
                      <div className="border-2 border-dashed border-white/10 rounded-xl p-8 text-center hover:bg-white/5 transition-colors group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                        {editingProject.imageUrl ? (
                          <div className="relative">
                            {editingProject.mediaType === 'video' ? (
                               <video src={editingProject.imageUrl} className="max-h-[300px] mx-auto rounded shadow-lg" controls />
                            ) : (
                               <img src={editingProject.imageUrl} alt="Preview" className="max-h-[300px] mx-auto rounded shadow-lg" />
                            )}
                            <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity">
                              <span className="flex items-center gap-2 text-white font-medium">
                                <Upload size={18} /> Change Media
                              </span>
                            </div>
                          </div>
                        ) : (
                          <div className="py-10">
                            <Upload className="mx-auto h-12 w-12 text-gray-500 mb-4" />
                            <p className="text-gray-400">Click to upload image or video</p>
                          </div>
                        )}
                        <input 
                          type="file" 
                          ref={fileInputRef}
                          onChange={handleImageUpload}
                          className="hidden"
                          accept="image/*,video/*"
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-2 text-center">
                        Files are saved locally. Large videos may impact browser performance.
                      </p>
                    </div>

                    <div className="pt-4 flex justify-end">
                      <button 
                        type="submit"
                        className="flex items-center gap-2 bg-white text-black px-8 py-3 rounded font-bold hover:bg-primary hover:text-white transition-colors"
                      >
                        <Save size={18} /> Save Project
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
