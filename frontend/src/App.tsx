import { PipelineToolbar } from '@/components/Toolbar';
import { PipelineUI } from '@/components/PipelineUI';
import { SubmitButton } from '@/components/SubmitButton';
import { ThemeToggle } from '@/components/ThemeToggle';

function App() {
  return (
    <div className="h-[calc(100vh-1rem)] bg-background text-foreground">
      <div className='flex flex-col h-full border rounded-md m-2 overflow-hidden'>
        {/* Header */}
        <header className="flex items-center justify-between px-4 py-2 border-b border-border bg-card">
          <h1 className="text-lg font-semibold">Pipeline Builder</h1>
          <div className='flex items-center gap-4'>
            {/* Submit Button */}
            <SubmitButton />
            <ThemeToggle />
          </div>

        </header>

        {/* Toolbar */}
        <PipelineToolbar />

        {/* Main Canvas */}
        <PipelineUI />
      </div>


    </div>
  );
}

export default App;
