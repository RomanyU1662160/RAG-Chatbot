'use client';
import { useState } from 'react';
import { processPDF } from './actions';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Loader2 } from 'lucide-react';

const Upload = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleFileUpload = async (e: React.FormEvent<HTMLFormElement>) => {
    try {
      e.preventDefault();
      setLoading(true);
      setError(null);
      setSuccess(false);

      const formData = new FormData(e.currentTarget);
      const result = await processPDF(formData);

      if (result.success) {
        setSuccess(true);
        e.currentTarget.reset();
        setLoading(false);
      } else {
        setError(result.error || 'An unknown error occurred');
        setLoading(false);
      }
    } catch (error) {
      console.error('Error processing PDF:::>>', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='flex flex-col items-center justify-center min-h-screen py-2'>
      <h1 className='text-4xl font-bold mb-4'>Upload PDF</h1>
      <p className='text-lg text-gray-600 mb-8'>
        Upload your PDF files to extract text and generate embeddings.
      </p>
      <Card className='w-full max-w-xl'>
        <CardHeader>
          {error && (
            <Alert variant='destructive' className='mb-4'>
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          {success && (
            <Alert variant='default' className='mb-4'>
              <AlertTitle>Success</AlertTitle>
              <AlertDescription>PDF processed successfully!</AlertDescription>
            </Alert>
          )}
        </CardHeader>
        <CardContent>
          <form onSubmit={handleFileUpload}>
            <input
              type='file'
              name='pdf'
              accept='application/pdf'
              className='mb-4 w-full border border-gray-300 rounded-md p-2'
              required
            />
            <Button
              type='submit'
              disabled={loading}
              className='w-full'
              variant='outline'
            >
              {loading ? (
                <>
                  <Loader2 className='animate-spin mr-2' />
                  Processing...
                </>
              ) : (
                'Upload and Process'
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Upload;
