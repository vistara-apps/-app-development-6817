import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input, Textarea } from '../ui/Input';
import { Job, Crew } from '../../types';
import { Plus, Calendar, MapPin, Clock, User, Edit3, Trash2 } from 'lucide-react';

interface JobManagementProps {
  jobs: Job[];
  crews: Crew[];
  onAddJob: (job: Omit<Job, 'jobId'>) => void;
  onUpdateJob: (jobId: string, updates: Partial<Job>) => void;
}

export function JobManagement({ jobs, crews, onAddJob, onUpdateJob }: JobManagementProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const [formData, setFormData] = useState({
    clientName: '',
    address: '',
    serviceType: '',
    estimatedDuration: 30,
    scheduledTime: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const jobData = {
      clientId: `client_${Date.now()}`,
      clientName: formData.clientName,
      address: formData.address,
      serviceType: formData.serviceType,
      estimatedDuration: formData.estimatedDuration,
      status: 'scheduled' as const,
      scheduledTime: new Date(formData.scheduledTime),
      coordinates: {
        lat: 39.7817 + (Math.random() - 0.5) * 0.1,
        lng: -89.6501 + (Math.random() - 0.5) * 0.1,
      }
    };

    if (editingJob) {
      onUpdateJob(editingJob.jobId, jobData);
      setEditingJob(null);
    } else {
      onAddJob(jobData);
    }

    setFormData({
      clientName: '',
      address: '',
      serviceType: '',
      estimatedDuration: 30,
      scheduledTime: '',
    });
    setShowAddForm(false);
  };

  const handleEdit = (job: Job) => {
    setEditingJob(job);
    setFormData({
      clientName: job.clientName,
      address: job.address,
      serviceType: job.serviceType,
      estimatedDuration: job.estimatedDuration,
      scheduledTime: job.scheduledTime.toISOString().slice(0, 16),
    });
    setShowAddForm(true);
  };

  const handleCancel = () => {
    setShowAddForm(false);
    setEditingJob(null);
    setFormData({
      clientName: '',
      address: '',
      serviceType: '',
      estimatedDuration: 30,
      scheduledTime: '',
    });
  };

  const getStatusColor = (status: Job['status']) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      case 'in-progress': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      case 'rescheduled': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const serviceTypes = [
    'Lawn Mowing',
    'Hedge Trimming',
    'Fertilization',
    'Weed Control',
    'Aeration',
    'Full Service',
    'Seasonal Cleanup'
  ];

  return (
    <div className="space-y-lg">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-heading">Job Management</h2>
          <p className="text-caption text-muted">Schedule and manage lawn care services</p>
        </div>
        <Button 
          onClick={() => setShowAddForm(true)}
          icon={Plus}
        >
          Add Job
        </Button>
      </div>

      {/* Add/Edit Job Form */}
      {showAddForm && (
        <Card variant="elevated">
          <CardHeader>
            <CardTitle>{editingJob ? 'Edit Job' : 'Add New Job'}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-md">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                <Input
                  label="Client Name"
                  value={formData.clientName}
                  onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                  required
                />
                <div>
                  <label className="text-sm font-medium text-text block mb-2">Service Type</label>
                  <select
                    value={formData.serviceType}
                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                    className="input w-full"
                    required
                  >
                    <option value="">Select service type</option>
                    {serviceTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
              </div>

              <Textarea
                label="Address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                required
                rows={2}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                <Input
                  label="Estimated Duration (minutes)"
                  type="number"
                  min="15"
                  max="480"
                  step="15"
                  value={formData.estimatedDuration}
                  onChange={(e) => setFormData({ ...formData, estimatedDuration: parseInt(e.target.value) })}
                  required
                />
                <Input
                  label="Scheduled Time"
                  type="datetime-local"
                  value={formData.scheduledTime}
                  onChange={(e) => setFormData({ ...formData, scheduledTime: e.target.value })}
                  required
                />
              </div>

              <div className="flex gap-md">
                <Button type="submit">
                  {editingJob ? 'Update Job' : 'Add Job'}
                </Button>
                <Button type="button" variant="secondary" onClick={handleCancel}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Jobs List */}
      <Card>
        <CardHeader>
          <CardTitle>All Jobs ({jobs.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {jobs.length === 0 ? (
            <div className="text-center py-8">
              <Calendar className="w-12 h-12 text-muted mx-auto mb-2" />
              <p className="text-muted">No jobs scheduled yet</p>
            </div>
          ) : (
            <div className="space-y-md">
              {jobs.map((job) => (
                <div key={job.jobId} className="p-4 border border-muted/30 rounded-md hover:shadow-card transition-shadow">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium text-text">{job.clientName}</h4>
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(job.status)}`}>
                            {job.status}
                          </span>
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => handleEdit(job)}
                            icon={Edit3}
                          >
                            Edit
                          </Button>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div className="flex items-center text-muted">
                          <MapPin className="w-4 h-4 mr-2" />
                          <span className="truncate">{job.address}</span>
                        </div>
                        <div className="flex items-center text-muted">
                          <Calendar className="w-4 h-4 mr-2" />
                          <span>{job.scheduledTime.toLocaleDateString()} {job.scheduledTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                        <div className="flex items-center text-muted">
                          <Clock className="w-4 h-4 mr-2" />
                          <span>{job.estimatedDuration} min • {job.serviceType}</span>
                        </div>
                      </div>

                      {job.assignedCrewId && (
                        <div className="flex items-center text-sm text-muted">
                          <User className="w-4 h-4 mr-2" />
                          <span>
                            Assigned to: {crews.find(c => c.crewId === job.assignedCrewId)?.crewName || 'Unknown Crew'}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}