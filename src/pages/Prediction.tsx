import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Upload, 
  Image as ImageIcon, 
  X, 
  Loader2,
  Sparkles,
  AlertCircle,
  Trash2,
  Package,
  FileBox,
  GlassWater,
  Newspaper,
  Leaf,
  HelpCircle,
  Recycle
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface UploadedImage {
  id: string;
  file: File;
  preview: string;
}

interface PredictionResult {
  imageId: string;
  imageName: string;
  preview: string;
  materialType: string;
  wasteCategory: string;
  confidence: number;
  icon: typeof Package;
  color: string;
}

const getCategoryInfo = (materialType: string): { icon: typeof Package; color: string } => {
  const categoryMap: Record<string, { icon: typeof Package; color: string }> = {
    "Plastic": { icon: Package, color: "bg-blue-500" },
    "Metal": { icon: Package, color: "bg-gray-500" },
    "Paper": { icon: Newspaper, color: "bg-amber-500" },
    "Glass": { icon: GlassWater, color: "bg-cyan-500" },
    "Cardboard Box": { icon: FileBox, color: "bg-orange-500" },
    "Biodegradable Waste": { icon: Leaf, color: "bg-eco-leaf" },
  };
  return categoryMap[materialType] || { icon: Package, color: "bg-muted" };
};

const Prediction = () => {
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [results, setResults] = useState<PredictionResult[] | null>(null);
  const { toast } = useToast();

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files).filter(file => 
      file.type.startsWith('image/')
    );
    addFiles(files);
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      addFiles(files);
    }
  };

  const addFiles = (files: File[]) => {
    const newImages: UploadedImage[] = files.map(file => ({
      id: Math.random().toString(36).substring(7),
      file,
      preview: URL.createObjectURL(file)
    }));
    setImages(prev => [...prev, ...newImages]);
    setResults(null);
  };

  const removeImage = (id: string) => {
    setImages(prev => {
      const image = prev.find(img => img.id === id);
      if (image) {
        URL.revokeObjectURL(image.preview);
      }
      return prev.filter(img => img.id !== id);
    });
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  };

  const handlePredict = async () => {
    if (images.length === 0) return;
    
    setIsProcessing(true);
    setProcessingProgress(0);
    
    const predictions: PredictionResult[] = [];
    
    for (let i = 0; i < images.length; i++) {
      const img = images[i];
      setProcessingProgress(Math.round(((i + 0.5) / images.length) * 100));
      
      try {
        const base64Image = await fileToBase64(img.file);
        
        const { data, error } = await supabase.functions.invoke('classify-garbage', {
          body: { imageBase64: base64Image }
        });
        
        if (error) {
          console.error('Classification error:', error);
          toast({
            variant: "destructive",
            title: "Classification Failed",
            description: `Failed to classify ${img.file.name}: ${error.message}`
          });
          continue;
        }
        
        const categoryInfo = getCategoryInfo(data.material_type);
        
        predictions.push({
          imageId: img.id,
          imageName: img.file.name,
          preview: img.preview,
          materialType: data.material_type,
          wasteCategory: data.waste_category,
          confidence: data.confidence,
          icon: categoryInfo.icon,
          color: categoryInfo.color
        });
        
      } catch (error) {
        console.error('Error processing image:', error);
        toast({
          variant: "destructive",
          title: "Error",
          description: `Failed to process ${img.file.name}`
        });
      }
      
      setProcessingProgress(Math.round(((i + 1) / images.length) * 100));
    }
    
    if (predictions.length > 0) {
      setResults(predictions);
      toast({
        title: "Classification Complete",
        description: `Successfully classified ${predictions.length} image(s)`
      });
    }
    
    setIsProcessing(false);
  };

  const resetPrediction = () => {
    images.forEach(img => URL.revokeObjectURL(img.preview));
    setImages([]);
    setResults(null);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-16 lg:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-background to-eco-mint/20" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">
                AI-Powered Classification
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-6">
              Garbage Classification
              <br />
              <span className="eco-text-gradient">Prediction</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Upload images of garbage and our AI will classify them into 
              categories like plastic, metal, paper, glass, cardboard, or biodegradable waste.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Upload Section */}
      <section className="py-12 lg:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {!results ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl mx-auto"
            >
              {/* Drop Zone */}
              <div
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`relative border-2 border-dashed rounded-2xl p-8 lg:p-12 text-center transition-all ${
                  isDragging 
                    ? 'border-primary bg-primary/5' 
                    : 'border-border hover:border-primary/50 hover:bg-muted/30'
                }`}
              >
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileInput}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                
                <motion.div
                  animate={{ scale: isDragging ? 1.05 : 1 }}
                  className="space-y-4"
                >
                  <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto">
                    <Upload className={`w-10 h-10 ${isDragging ? 'text-primary' : 'text-muted-foreground'}`} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                      {isDragging ? 'Drop your images here' : 'Upload Garbage Images'}
                    </h3>
                    <p className="text-muted-foreground">
                      Drag and drop images here, or click to browse
                    </p>
                    <p className="text-sm text-muted-foreground/70 mt-1">
                      Supports: JPG, PNG, WEBP (Max 10MB each)
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Preview Grid */}
              <AnimatePresence mode="popLayout">
                {images.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-8"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-display text-lg font-semibold text-foreground">
                        Uploaded Images ({images.length})
                      </h3>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={resetPrediction}
                        className="text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Clear All
                      </Button>
                    </div>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                      {images.map((img) => (
                        <motion.div
                          key={img.id}
                          layout
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          className="relative group aspect-square rounded-xl overflow-hidden border border-border"
                        >
                          <img
                            src={img.preview}
                            alt={img.file.name}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-foreground/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <button
                              onClick={() => removeImage(img.id)}
                              className="p-2 rounded-full bg-destructive text-destructive-foreground hover:scale-110 transition-transform"
                            >
                              <X className="w-5 h-5" />
                            </button>
                          </div>
                          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-foreground/80 to-transparent p-2">
                            <p className="text-xs text-primary-foreground truncate">
                              {img.file.name}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {/* Predict Button */}
                    <div className="mt-8 text-center">
                      <Button
                        size="lg"
                        onClick={handlePredict}
                        disabled={isProcessing}
                        className="min-w-[200px]"
                      >
                        {isProcessing ? (
                          <>
                            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                            Analyzing...
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-5 h-5 mr-2" />
                            Predict ({images.length} image{images.length !== 1 ? 's' : ''})
                          </>
                        )}
                      </Button>
                    </div>

                    {isProcessing && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mt-8 max-w-md mx-auto"
                      >
                        <p className="text-sm text-center text-muted-foreground mb-2">
                          Analyzing images with AI... {processingProgress}%
                        </p>
                        <Progress value={processingProgress} className="h-2" />
                      </motion.div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Info Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-12"
              >
                <Card className="border-border/50 bg-muted/30">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <HelpCircle className="w-5 h-5 text-primary" />
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-semibold text-foreground">How it works</h4>
                        <p className="text-sm text-muted-foreground">
                          Our AI model analyzes uploaded images and classifies garbage into 
                          six categories: <strong>Plastic</strong>, <strong>Metal</strong>, 
                          <strong> Paper</strong>, <strong>Glass</strong>, <strong>Cardboard Box</strong>, 
                          and <strong>Biodegradable Waste</strong>. For best results, ensure the 
                          garbage item is clearly visible in the image.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          ) : (
            /* Results Section */
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-5xl mx-auto"
            >
              <div className="text-center mb-12">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", bounce: 0.5 }}
                  className="w-20 h-20 rounded-full bg-eco-leaf/20 flex items-center justify-center mx-auto mb-4"
                >
                  <Sparkles className="w-10 h-10 text-eco-leaf" />
                </motion.div>
                <h2 className="font-display text-3xl font-bold text-foreground mb-2">
                  Classification Results
                </h2>
                <p className="text-muted-foreground">
                  Our AI has analyzed your images. Here are the predictions:
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.map((result, index) => (
                  <motion.div
                    key={result.imageId}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="overflow-hidden hover-lift border-border/50">
                      <div className="aspect-square relative">
                        <img
                          src={result.preview}
                          alt={result.imageName}
                          className="w-full h-full object-cover"
                        />
                        <div className={`absolute top-3 right-3 ${result.color} text-primary-foreground px-3 py-1.5 rounded-full text-sm font-medium flex items-center gap-1.5 shadow-lg`}>
                          <result.icon className="w-4 h-4" />
                          {result.materialType}
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <h4 className="font-medium text-foreground truncate mb-3">
                          {result.imageName}
                        </h4>
                        
                        {/* Waste Category Badge */}
                        <div className="mb-3">
                          <div className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs font-medium ${
                            result.wasteCategory === 'Biodegradable Waste' 
                              ? 'bg-eco-leaf/20 text-eco-leaf' 
                              : 'bg-destructive/20 text-destructive'
                          }`}>
                            <Recycle className="w-3 h-3" />
                            {result.wasteCategory}
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Confidence</span>
                            <span className="font-semibold text-foreground">{result.confidence}%</span>
                          </div>
                          <Progress value={result.confidence} className="h-2" />
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="mt-12 flex flex-wrap justify-center gap-4">
                <Button
                  size="lg"
                  onClick={resetPrediction}
                  variant="outline"
                >
                  <ImageIcon className="w-5 h-5 mr-2" />
                  Upload New Images
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 lg:py-24 bg-secondary/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-4">
              Supported Categories
            </h2>
            <p className="text-muted-foreground">
              Our AI can classify garbage into the following categories
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { name: "Plastic", icon: Package, color: "bg-blue-500" },
              { name: "Metal", icon: Package, color: "bg-gray-500" },
              { name: "Paper", icon: Newspaper, color: "bg-amber-500" },
              { name: "Glass", icon: GlassWater, color: "bg-cyan-500" },
              { name: "Cardboard Box", icon: FileBox, color: "bg-orange-500" },
              { name: "Biodegradable", icon: Leaf, color: "bg-eco-leaf" },
            ].map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="text-center hover-lift border-border/50">
                  <CardContent className="p-4">
                    <div className={`w-12 h-12 rounded-xl ${category.color} flex items-center justify-center mx-auto mb-3 text-primary-foreground`}>
                      <category.icon className="w-6 h-6" />
                    </div>
                    <p className="text-sm font-medium text-foreground">
                      {category.name}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Prediction;
