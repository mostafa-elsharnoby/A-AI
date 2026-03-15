import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality, Type, FunctionDeclaration } from "@google/genai";
import { Mic, MicOff, Video, VideoOff, Send, MessageSquare } from 'lucide-react';
import { cn } from '../lib/utils';

const generateVideoDeclaration: FunctionDeclaration = {
  name: "generateEducationalVideo",
  description: "Generate a short educational video to visually explain a concept to the student. Use this when the student asks for a video, animation, or visual explanation.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      prompt: {
        type: Type.STRING,
        description: "A highly detailed visual description of the video to generate. Must be descriptive and focus on visual elements."
      }
    },
    required: ["prompt"]
  }
};

export const LiveTutor: React.FC = () => {
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(false);
  const [transcription, setTranscription] = useState<string[]>([]);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isVideoGenerating, setIsVideoGenerating] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sessionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [volume, setVolume] = useState(0);

  const isMutedRef = useRef(isMuted);
  const isVideoOnRef = useRef(isVideoOn);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  useEffect(() => {
    isVideoOnRef.current = isVideoOn;
  }, [isVideoOn]);

  const connectWithRetry = async (ai: GoogleGenAI, retries = 3): Promise<any> => {
    for (let i = 0; i < retries; i++) {
      try {
        console.log(`Connecting to Live API (Attempt ${i + 1}/${retries})...`);
        const session = await ai.live.connect({
          model: "gemini-2.5-flash-native-audio-preview-09-2025",
          config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: {
              voiceConfig: { prebuiltVoiceConfig: { voiceName: "Zephyr" } },
            },
            systemInstruction: "You are an expert Egyptian tutor. Speak in a friendly Egyptian dialect. You help students with the Egyptian national curriculum. You are patient, encouraging, and use simple explanations. You can see their homework through the camera and hear their questions. Start by greeting the student warmly in Egyptian Arabic. If the student asks for a video explanation, use the generateEducationalVideo tool.",
            inputAudioTranscription: {},
            outputAudioTranscription: {},
            tools: [{ functionDeclarations: [generateVideoDeclaration] }],
          },
          callbacks: {
            onopen: () => {
              console.log("Live API connection opened");
              setIsConnected(true);
              setIsConnecting(false);
              setTranscription(prev => [...prev, "System: Connected. You can speak now!"]);
              startMedia();
            },
            onmessage: async (message: LiveServerMessage) => {
              console.log("Received message:", message);
              
              if (message.toolCall) {
                const call = message.toolCall.functionCalls.find(c => c.name === "generateEducationalVideo");
                if (call) {
                  const prompt = call.args.prompt as string;
                  
                  sessionRef.current?.sendToolResponse({
                    functionResponses: [{
                      id: call.id,
                      name: call.name,
                      response: { result: "Video generation started. Tell the student it will take about 1-2 minutes to render." }
                    }]
                  });

                  generateVideo(prompt);
                }
              }

              if (message.serverContent?.modelTurn?.parts) {
                for (const part of message.serverContent.modelTurn.parts) {
                  if (part.inlineData?.data) {
                    playAudio(part.inlineData.data);
                  }
                  if (part.text) {
                    setTranscription(prev => [...prev, `AI: ${part.text}`]);
                  }
                }
              }

              if (message.serverContent?.interrupted) {
                console.log("Model interrupted");
              }
            },
            onclose: () => {
              console.log("Live API connection closed");
              setIsConnected(false);
              setTranscription(prev => [...prev, "System: Session ended."]);
              stopMedia();
            },
            onerror: (error) => {
              console.error("Live API Error:", error);
              setIsConnecting(false);
              setTranscription(prev => [...prev, `Error: ${error.message || 'Unknown error'}`]);
            }
          }
        });
        return session;
      } catch (error: any) {
        console.error(`Connection attempt ${i + 1} failed:`, error);
        if (i === retries - 1) throw error;
        setTranscription(prev => [...prev, `System: Connection timeout. Retrying (${i + 1}/${retries})...`]);
        await new Promise(resolve => setTimeout(resolve, 2000)); // Wait 2s before retry
      }
    }
  };

  const startSession = async () => {
    setIsConnecting(true);
    setTranscription(prev => [...prev, "System: Connecting to Nile AI..."]);
    try {
      // API Key Selection for Veo models
      if (window.aistudio) {
        const hasKey = await window.aistudio.hasSelectedApiKey();
        if (!hasKey) {
          setTranscription(prev => [...prev, "System: Please select a paid API key for video generation..."]);
          await window.aistudio.openSelectKey();
        }
      }

      // Ensure AudioContext is created/resumed on user gesture
      if (!audioContextRef.current) {
        audioContextRef.current = new AudioContext({ sampleRate: 16000 });
      }
      if (audioContextRef.current.state === 'suspended') {
        await audioContextRef.current.resume();
      }

      const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
      const ai = new GoogleGenAI({ apiKey: apiKey as string });
      
      const session = await connectWithRetry(ai);
      sessionRef.current = session;
    } catch (error: any) {
      console.error("Failed to connect:", error);
      setIsConnecting(false);
      setTranscription(prev => [...prev, `System: Connection failed - ${error.message}`]);
    }
  };

  const generateVideo = async (prompt: string) => {
    setIsVideoGenerating(true);
    setVideoUrl(null);
    setTranscription(prev => [...prev, `System: Generating video for "${prompt}"...`]);
    try {
      const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
      const videoAi = new GoogleGenAI({ apiKey: apiKey as string });
      
      let operation = await videoAi.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt,
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: '16:9'
        }
      });

      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await videoAi.operations.getVideosOperation({operation: operation});
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        const response = await fetch(downloadLink, {
          method: 'GET',
          headers: { 'x-goog-api-key': apiKey as string },
        });
        const blob = await response.blob();
        setVideoUrl(URL.createObjectURL(blob));
        setTranscription(prev => [...prev, `System: Video generation complete!`]);
      } else {
        throw new Error("No video URI returned");
      }
    } catch (error: any) {
      console.error("Video generation failed:", error);
      
      // Handle permission denied or missing key errors
      if (error.message?.includes("PERMISSION_DENIED") || error.message?.includes("403")) {
        setTranscription(prev => [...prev, "System: Video generation failed (Permission Denied). Please ensure you have selected a paid API key with billing enabled."]);
        if (window.aistudio) {
          await window.aistudio.openSelectKey();
        }
      } else {
        setTranscription(prev => [...prev, `System: Video generation failed - ${error.message}`]);
      }
    } finally {
      setIsVideoGenerating(false);
    }
  };

  const startMedia = async () => {
    try {
      console.log("Requesting media devices...");
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: true, 
        video: true 
      });
      streamRef.current = stream;
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      // Audio Processing (Input)
      if (!audioContextRef.current) {
        audioContextRef.current = new AudioContext({ sampleRate: 16000 });
      }
      
      const source = audioContextRef.current.createMediaStreamSource(stream);
      const processor = audioContextRef.current.createScriptProcessor(4096, 1, 1);
      
      sourceRef.current = source;
      processorRef.current = processor;
      
      source.connect(processor);
      processor.connect(audioContextRef.current.destination);

      processor.onaudioprocess = (e) => {
        if (sessionRef.current && !isMutedRef.current) {
          const inputData = e.inputBuffer.getChannelData(0);
          
          // Simple volume meter logic
          let sum = 0;
          for (let i = 0; i < inputData.length; i++) {
            sum += inputData[i] * inputData[i];
          }
          const volumeValue = Math.sqrt(sum / inputData.length);
          setVolume(volumeValue);

          const pcmData = new Int16Array(inputData.length);
          for (let i = 0; i < inputData.length; i++) {
            pcmData[i] = Math.max(-1, Math.min(1, inputData[i])) * 0x7FFF;
          }
          
          const base64Data = arrayBufferToBase64(pcmData.buffer);
          sessionRef.current.sendRealtimeInput({
            media: { data: base64Data, mimeType: 'audio/pcm;rate=16000' }
          });
        }
      };

      // Video Processing (Throttled Frames)
      let lastFrameTime = 0;
      const captureFrame = (now: number) => {
        if (sessionRef.current && isVideoOnRef.current && videoRef.current && canvasRef.current) {
          if (now - lastFrameTime > 1000) { // Send 1 frame per second
            const ctx = canvasRef.current.getContext('2d');
            if (ctx) {
              ctx.drawImage(videoRef.current, 0, 0, 320, 240);
              const base64Data = canvasRef.current.toDataURL('image/jpeg', 0.6).split(',')[1];
              sessionRef.current?.sendRealtimeInput({
                media: { data: base64Data, mimeType: 'image/jpeg' }
              });
              lastFrameTime = now;
            }
          }
        }
        if (sessionRef.current) requestAnimationFrame(captureFrame);
      };
      requestAnimationFrame(captureFrame);

    } catch (error) {
      console.error("Media access error:", error);
    }
  };

  const stopMedia = () => {
    streamRef.current?.getTracks().forEach(track => track.stop());
    
    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }
    if (sourceRef.current) {
      sourceRef.current.disconnect();
      sourceRef.current = null;
    }

    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      audioContextRef.current.close().catch(console.error);
    }
  };

  const audioQueue = useRef<Int16Array[]>([]);
  const isPlaying = useRef(false);

  const arrayBufferToBase64 = (buffer: ArrayBuffer) => {
    let binary = '';
    const bytes = new Uint8Array(buffer);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  };

  const processAudioQueue = async () => {
    if (isPlaying.current || audioQueue.current.length === 0 || !audioContextRef.current) return;
    
    isPlaying.current = true;
    const pcmData = audioQueue.current.shift()!;
    
    try {
      const audioBuffer = audioContextRef.current.createBuffer(1, pcmData.length, 24000);
      const channelData = audioBuffer.getChannelData(0);
      for (let i = 0; i < pcmData.length; i++) {
        channelData[i] = pcmData[i] / 32768.0;
      }

      const source = audioContextRef.current.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(audioContextRef.current.destination);
      source.onended = () => {
        isPlaying.current = false;
        processAudioQueue();
      };
      source.start();
    } catch (e) {
      console.error("Playback error:", e);
      isPlaying.current = false;
      processAudioQueue();
    }
  };

  const playAudio = (base64Data: string) => {
    const binaryString = atob(base64Data);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    const pcmData = new Int16Array(bytes.buffer);
    audioQueue.current.push(pcmData);
    processAudioQueue();
  };

  return (
    <div className="flex flex-col h-full bg-[#151619] rounded-2xl overflow-hidden border border-white/5 shadow-2xl">
      {/* Video Preview */}
      <div className="relative aspect-video bg-black flex items-center justify-center">
        <video 
          ref={videoRef} 
          autoPlay 
          muted 
          playsInline 
          className={cn("w-full h-full object-cover", !isVideoOn && "hidden")}
        />
        {!isVideoOn && (
          <div className="flex flex-col items-center gap-4 text-white/40">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
              <VideoOff size={32} />
            </div>
            <p className="text-xs font-mono uppercase tracking-widest">Camera Off</p>
          </div>
        )}
        
        {/* Status Overlay */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <div className={cn(
              "w-2 h-2 rounded-full animate-pulse",
              isConnected ? "bg-emerald-500" : "bg-red-500"
            )} />
            <span className="text-[10px] font-mono text-white/50 uppercase tracking-widest">
              {isConnected ? "Live Session" : "Offline"}
            </span>
          </div>
          
          {/* Volume Meter */}
          {isConnected && !isMuted && (
            <div className="flex items-center gap-1 h-3">
              {[...Array(5)].map((_, i) => (
                <div 
                  key={i}
                  className={cn(
                    "w-1 h-full rounded-full transition-all duration-75",
                    volume * 10 > i ? "bg-emerald-500" : "bg-white/10"
                  )}
                />
              ))}
            </div>
          )}
        </div>

        <canvas ref={canvasRef} width={320} height={240} className="hidden" />
      </div>

      {/* Controls */}
      <div className="p-6 flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsMuted(!isMuted)}
              className={cn(
                "w-12 h-12 rounded-full flex items-center justify-center transition-all",
                isMuted ? "bg-red-500/20 text-red-500" : "bg-white/5 text-white hover:bg-white/10"
              )}
            >
              {isMuted ? <MicOff size={20} /> : <Mic size={20} />}
            </button>
            <button 
              onClick={() => setIsVideoOn(!isVideoOn)}
              className={cn(
                "w-12 h-12 rounded-full flex items-center justify-center transition-all",
                !isVideoOn ? "bg-red-500/20 text-red-500" : "bg-white/5 text-white hover:bg-white/10"
              )}
            >
              {!isVideoOn ? <VideoOff size={20} /> : <Video size={20} />}
            </button>
          </div>

          {!isConnected ? (
            <button 
              onClick={startSession}
              disabled={isConnecting}
              className="px-8 py-3 bg-emerald-500 text-white rounded-full font-medium text-sm hover:bg-emerald-600 transition-all disabled:opacity-50"
            >
              {isConnecting ? "Connecting..." : "Start Session"}
            </button>
          ) : (
            <button 
              onClick={() => sessionRef.current?.close()}
              className="px-8 py-3 bg-red-500 text-white rounded-full font-medium text-sm hover:bg-red-600 transition-all"
            >
              End Session
            </button>
          )}
        </div>

        {/* Transcription Area */}
        <div className="h-32 bg-black/40 rounded-xl p-4 overflow-y-auto border border-white/5">
          <div className="flex items-center gap-2 mb-2 opacity-30">
            <MessageSquare size={12} className="text-white" />
            <span className="text-[10px] font-mono text-white uppercase tracking-widest">Live Transcription</span>
          </div>
          {transcription.length === 0 ? (
            <p className="text-white/20 text-xs italic">Waiting for conversation...</p>
          ) : (
            <div className="space-y-2">
              {transcription.map((t, i) => (
                <p key={i} className="text-white/70 text-xs font-light leading-relaxed">{t}</p>
              ))}
            </div>
          )}
        </div>

        {/* Video Generation Area */}
        {(isVideoGenerating || videoUrl) && (
          <div className="bg-black/40 rounded-xl p-4 border border-white/5">
            <div className="flex items-center justify-between mb-3 opacity-50">
              <div className="flex items-center gap-2">
                <Video size={14} className="text-emerald-500" />
                <span className="text-[10px] font-mono text-white uppercase tracking-widest">Veo Video Generator</span>
              </div>
              <a 
                href="https://ai.google.dev/gemini-api/docs/billing" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[8px] font-mono text-emerald-500 hover:underline"
              >
                Billing Info
              </a>
            </div>
            
            {isVideoGenerating && (
              <div className="flex flex-col items-center justify-center py-8 gap-4">
                <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
                <p className="text-xs font-mono text-emerald-500 animate-pulse">Rendering Educational Video...</p>
              </div>
            )}
            
            {videoUrl && !isVideoGenerating && (
              <video 
                src={videoUrl} 
                controls 
                autoPlay 
                className="w-full rounded-lg border border-white/10"
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};
