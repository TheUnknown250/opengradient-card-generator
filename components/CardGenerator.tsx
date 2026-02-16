"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Upload, Download, Sparkles } from "lucide-react"

interface RoleConfig {
  name: string
  rank: number
  gradient: string[]
  glow: string
  displayColor: string
}

const roleConfigs: Record<string, RoleConfig> = {
  quant_catalyst: {
    name: 'Quant Catalyst',
    rank: 0,
    gradient: ['#fca5a5', '#f87171', '#ef4444'],
    glow: 'rgba(239, 68, 68, 0.6)',
    displayColor: '#ef4444'
  },
  quantling: {
    name: 'Quantling',
    rank: 1,
    gradient: ['#1e3a8a', '#1e40af', '#2563eb'],
    glow: 'rgba(37, 99, 235, 0.6)',
    displayColor: '#2563eb'
  },
  quant_apprentice: {
    name: 'Quant Apprentice',
    rank: 2,
    gradient: ['#064e3b', '#065f46', '#047857'],
    glow: 'rgba(4, 120, 87, 0.6)',
    displayColor: '#047857'
  },
  quant_associate: {
    name: 'Quant Associate',
    rank: 3,
    gradient: ['#22c55e', '#4ade80', '#86efac'],
    glow: 'rgba(74, 222, 128, 0.6)',
    displayColor: '#4ade80'
  },
  senior_quant: {
    name: 'Senior Quant',
    rank: 4,
    gradient: ['#d97706', '#f59e0b', '#fbbf24'],
    glow: 'rgba(245, 158, 11, 0.6)',
    displayColor: '#f59e0b'
  },
  master_quant: {
    name: 'Master Quant',
    rank: 5,
    gradient: ['#facc15', '#fbbf24', '#fde047'],
    glow: 'rgba(251, 191, 36, 0.6)',
    displayColor: '#fbbf24'
  },
  elite_quant: {
    name: 'Elite Quant',
    rank: 6,
    gradient: ['#a855f7', '#c026d3', '#d946ef'],
    glow: 'rgba(168, 85, 247, 0.6)',
    displayColor: '#c026d3'
  },
  supreme_quant: {
    name: 'The Supreme Quant',
    rank: 7,
    gradient: ['#dc2626', '#ef4444', '#f87171'],
    glow: 'rgba(239, 68, 68, 0.6)',
    displayColor: '#ef4444'
  },
  quontent_creators: {
    name: 'Quontent Creator',
    rank: 8,
    gradient: ['#0ea5e9', '#06b6d4', '#22d3ee'],
    glow: 'rgba(6, 182, 212, 0.6)',
    displayColor: '#06b6d4'
  },
  gradient_artist: {
    name: 'Gradient Artist',
    rank: 9,
    gradient: ['#f59e0b', '#fbbf24', '#fde047'],
    glow: 'rgba(251, 191, 36, 0.6)',
    displayColor: '#fbbf24'
  },
  og: {
    name: 'OG',
    rank: 10,
    gradient: ['#a855f7', '#c026d3', '#e879f9'],
    glow: 'rgba(168, 85, 247, 0.6)',
    displayColor: '#a855f7'
  },
  alpha_og: {
    name: 'Alpha OG',
    rank: 11,
    gradient: ['#94a3b8', '#cbd5e1', '#e2e8f0'],
    glow: 'rgba(203, 213, 225, 0.6)',
    displayColor: '#cbd5e1'
  }
}

export default function CardGenerator() {
  const [username, setUsername] = useState("CryptoWizard")
  const [selectedRoles, setSelectedRoles] = useState<Set<string>>(new Set(['og']))
  const [uploadedImage, setUploadedImage] = useState<HTMLImageElement | null>(null)
  const [logoImage, setLogoImage] = useState<HTMLImageElement | null>(null)
  const [isDownloading, setIsDownloading] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    // Load logo
    const logo = new Image()
    logo.crossOrigin = "anonymous"
    logo.onload = () => setLogoImage(logo)
    logo.src = "/logo.jpg"
  }, [])

  useEffect(() => {
    if (selectedRoles.size > 0) {
      generateCard()
    }
  }, [username, selectedRoles, uploadedImage, logoImage])

  const handleRoleToggle = (roleKey: string) => {
    const newRoles = new Set(selectedRoles)
    if (newRoles.has(roleKey)) {
      newRoles.delete(roleKey)
    } else {
      newRoles.add(roleKey)
    }
    setSelectedRoles(newRoles)
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const img = new Image()
        img.onload = () => setUploadedImage(img)
        img.src = event.target?.result as string
      }
      reader.readAsDataURL(file)
    }
  }

  const generateCard = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const sortedRoles = Array.from(selectedRoles)
      .map(key => ({ key, ...roleConfigs[key] }))
      .sort((a, b) => b.rank - a.rank)

    if (sortedRoles.length === 0) return

    const highestRole = sortedRoles[0]

    canvas.width = 1080
    canvas.height = 1080

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Draw background gradient
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
    gradient.addColorStop(0, highestRole.gradient[0])
    gradient.addColorStop(0.5, highestRole.gradient[1])
    gradient.addColorStop(1, highestRole.gradient[2])
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Add darker overlay
    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Draw abstract waves
    drawAbstractWaves(ctx, canvas, highestRole.gradient)

    // Draw particles
    drawParticles(ctx, canvas, highestRole.gradient[0])

    // Draw logos in corners
    if (logoImage) {
      drawLogosInCorners(ctx, canvas, logoImage)
    }

    // Draw profile picture
    if (uploadedImage) {
      drawProfilePicture(ctx, canvas, uploadedImage, highestRole.glow)
    }

    // Draw username
    drawUsername(ctx, canvas, username)

    // Draw role badges
    drawRoleBadges(ctx, canvas, sortedRoles)

    // Draw footer
    drawFooter(ctx, canvas)
  }

  const drawAbstractWaves = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, colors: string[]) => {
    ctx.save()
    ctx.globalAlpha = 0.15

    const gradient1 = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
    gradient1.addColorStop(0, colors[0])
    gradient1.addColorStop(1, colors[2])

    ctx.fillStyle = gradient1
    ctx.beginPath()
    ctx.moveTo(0, canvas.height * 0.3)
    ctx.bezierCurveTo(
      canvas.width * 0.3, canvas.height * 0.2,
      canvas.width * 0.7, canvas.height * 0.4,
      canvas.width, canvas.height * 0.3
    )
    ctx.lineTo(canvas.width, canvas.height)
    ctx.lineTo(0, canvas.height)
    ctx.closePath()
    ctx.fill()

    const gradient2 = ctx.createLinearGradient(0, canvas.height, canvas.width, 0)
    gradient2.addColorStop(0, colors[1])
    gradient2.addColorStop(1, colors[0])

    ctx.fillStyle = gradient2
    ctx.beginPath()
    ctx.moveTo(0, canvas.height * 0.7)
    ctx.bezierCurveTo(
      canvas.width * 0.4, canvas.height * 0.6,
      canvas.width * 0.6, canvas.height * 0.8,
      canvas.width, canvas.height * 0.7
    )
    ctx.lineTo(canvas.width, canvas.height)
    ctx.lineTo(0, canvas.height)
    ctx.closePath()
    ctx.fill()

    ctx.restore()
  }

  const drawParticles = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, color: string) => {
    ctx.save()
    ctx.fillStyle = color
    ctx.globalAlpha = 0.3

    for (let i = 0; i < 50; i++) {
      const x = Math.random() * canvas.width
      const y = Math.random() * canvas.height
      const size = Math.random() * 4 + 1

      ctx.beginPath()
      ctx.arc(x, y, size, 0, Math.PI * 2)
      ctx.fill()
    }

    ctx.restore()
  }

  const drawLogosInCorners = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, logo: HTMLImageElement) => {
    const logoSize = 70
    const margin = 40

    const positions = [
      { x: margin, y: margin },
      { x: canvas.width - logoSize - margin, y: margin },
      { x: margin, y: canvas.height - logoSize - margin },
      { x: canvas.width - logoSize - margin, y: canvas.height - logoSize - margin }
    ]

    positions.forEach(pos => {
      ctx.save()

      // White circular background
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)'
      ctx.beginPath()
      ctx.arc(pos.x + logoSize / 2, pos.y + logoSize / 2, logoSize / 2 + 5, 0, Math.PI * 2)
      ctx.fill()

      // Shadow
      ctx.shadowColor = 'rgba(0, 0, 0, 0.3)'
      ctx.shadowBlur = 10

      // Draw logo
      ctx.drawImage(logo, pos.x, pos.y, logoSize, logoSize)

      ctx.restore()
    })
  }

  const drawProfilePicture = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, img: HTMLImageElement, glow: string) => {
    const size = 240
    const x = canvas.width / 2
    const y = 300

    ctx.shadowColor = glow
    ctx.shadowBlur = 40

    ctx.save()
    ctx.beginPath()
    ctx.arc(x, y, size / 2, 0, Math.PI * 2)
    ctx.closePath()
    ctx.clip()

    const aspect = img.width / img.height
    let drawWidth, drawHeight, drawX, drawY

    if (aspect > 1) {
      drawHeight = img.height
      drawWidth = drawHeight
      drawX = (img.width - drawWidth) / 2
      drawY = 0
    } else {
      drawWidth = img.width
      drawHeight = drawWidth
      drawX = 0
      drawY = (img.height - drawHeight) / 2
    }

    ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight, x - size / 2, y - size / 2, size, size)

    ctx.restore()

    // Border
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = 6
    ctx.shadowBlur = 0
    ctx.beginPath()
    ctx.arc(x, y, size / 2, 0, Math.PI * 2)
    ctx.stroke()
  }

  const drawUsername = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, name: string) => {
    const y = 490
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 56px sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'

    ctx.shadowColor = 'rgba(0, 0, 0, 0.5)'
    ctx.shadowBlur = 10
    ctx.shadowOffsetY = 4
    ctx.fillText(name, canvas.width / 2, y)

    ctx.shadowBlur = 0
    ctx.shadowOffsetY = 0
  }

  const drawRoleBadges = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, roles: any[]) => {
    const badgeSpacing = 65
    let currentY = 580
    const maxBadges = Math.min(roles.length, 4)

    for (let i = 0; i < maxBadges; i++) {
      const role = roles[i]
      const badgeWidth = 420
      const badgeHeight = 55
      const badgeX = canvas.width / 2 - badgeWidth / 2

      const gradient = ctx.createLinearGradient(badgeX, currentY, badgeX + badgeWidth, currentY + badgeHeight)
      gradient.addColorStop(0, role.gradient[0])
      gradient.addColorStop(0.5, role.gradient[1])
      gradient.addColorStop(1, role.gradient[2])

      ctx.fillStyle = gradient
      roundRect(ctx, badgeX, currentY, badgeWidth, badgeHeight, 28)
      ctx.fill()

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)'
      ctx.lineWidth = 3
      roundRect(ctx, badgeX, currentY, badgeWidth, badgeHeight, 28)
      ctx.stroke()

      ctx.fillStyle = '#ffffff'
      ctx.font = i === 0 ? 'bold 36px sans-serif' : 'bold 30px sans-serif'
      ctx.textAlign = 'center'
      ctx.shadowColor = 'rgba(0, 0, 0, 0.3)'
      ctx.shadowBlur = 5
      ctx.fillText(role.name, canvas.width / 2, currentY + badgeHeight / 2 + 2)
      ctx.shadowBlur = 0

      currentY += badgeSpacing
    }
  }

  const drawFooter = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    const y = canvas.height - 80
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)'
    ctx.font = '22px sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('COMMUNITY MEMBER', canvas.width / 2, y)
  }

  const roundRect = (ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, radius: number) => {
    ctx.beginPath()
    ctx.moveTo(x + radius, y)
    ctx.lineTo(x + width - radius, y)
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius)
    ctx.lineTo(x + width, y + height - radius)
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height)
    ctx.lineTo(x + radius, y + height)
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius)
    ctx.lineTo(x, y + radius)
    ctx.quadraticCurveTo(x, y, x + radius, y)
    ctx.closePath()
  }

  const handleDownload = async () => {
    const canvas = canvasRef.current
    if (!canvas) {
      alert('Please generate a card first!')
      return
    }

    setIsDownloading(true)

    try {
      // Small delay to show loading state
      await new Promise(resolve => setTimeout(resolve, 300))

      // Method 1: Using toBlob (preferred, works in all modern browsers)
      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob)
          const link = document.createElement('a')
          link.download = `${username}_OpenGradient_Card.png`
          link.href = url
          
          // Trigger download
          document.body.appendChild(link)
          link.click()
          document.body.removeChild(link)
          
          // Cleanup
          setTimeout(() => {
            URL.revokeObjectURL(url)
            setIsDownloading(false)
          }, 100)
        } else {
          // Fallback method if blob creation fails
          downloadUsingDataURL()
        }
      }, 'image/png', 1.0)
    } catch (error) {
      console.error('Download error:', error)
      // Fallback to data URL method
      downloadUsingDataURL()
    }
  }

  const downloadUsingDataURL = () => {
    const canvas = canvasRef.current
    if (!canvas) {
      setIsDownloading(false)
      return
    }

    try {
      const dataURL = canvas.toDataURL('image/png')
      const link = document.createElement('a')
      link.download = `${username}_OpenGradient_Card.png`
      link.href = dataURL
      
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      
      setIsDownloading(false)
    } catch (error) {
      console.error('Fallback download error:', error)
      alert('Download failed. Please try again or use a different browser.')
      setIsDownloading(false)
    }
  }

  const sortedRoleEntries = Object.entries(roleConfigs).sort((a, b) => a[1].rank - b[1].rank)

  return (
    <div className="grid lg:grid-cols-2 gap-8 animate-fade-in">
      {/* Input Section */}
      <Card className="backdrop-blur-xl bg-slate-900/60 border-indigo-500/20">
        <CardContent className="p-6 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              className="bg-slate-950/50 border-indigo-500/30"
            />
          </div>

          <div className="space-y-3">
            <Label>Select Your Roles (Multiple)</Label>
            <div className="grid grid-cols-2 gap-3 max-h-80 overflow-y-auto p-2 bg-slate-950/30 rounded-lg">
              {sortedRoleEntries.map(([key, config]) => (
                <div
                  key={key}
                  className="flex items-center space-x-2 p-3 rounded-lg bg-slate-900/60 border border-indigo-500/20 hover:border-indigo-500/40 transition-all cursor-pointer"
                  onClick={() => handleRoleToggle(key)}
                >
                  <Checkbox
                    id={`role-${key}`}
                    checked={selectedRoles.has(key)}
                    onCheckedChange={() => handleRoleToggle(key)}
                  />
                  <label
                    htmlFor={`role-${key}`}
                    className="text-xs font-semibold cursor-pointer"
                    style={{ color: config.displayColor }}
                  >
                    {config.name}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Profile Picture</Label>
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-indigo-500/40 rounded-lg p-6 text-center cursor-pointer hover:border-indigo-500 transition-all bg-slate-950/30"
            >
              {uploadedImage ? (
                <img src={uploadedImage.src} alt="Preview" className="w-20 h-20 rounded-full mx-auto border-2 border-indigo-500" />
              ) : (
                <Upload className="w-12 h-12 mx-auto text-indigo-400" />
              )}
              <p className="text-sm text-slate-400 mt-2">
                {uploadedImage ? "Change picture" : "Click to upload profile picture"}
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>
          </div>

          <Button
            onClick={generateCard}
            className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            Generate Card
          </Button>
        </CardContent>
      </Card>

      {/* Preview Section */}
      <div className="space-y-6 animate-fade-in animation-delay-200">
        <Card className="backdrop-blur-xl bg-slate-900/60 border-indigo-500/20 overflow-hidden">
          <CardContent className="p-6">
            <canvas
              ref={canvasRef}
              className="w-full rounded-lg shadow-2xl"
            />
          </CardContent>
        </Card>

        <Button
          onClick={handleDownload}
          disabled={isDownloading}
          className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {isDownloading ? (
            <>
              <div className="w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Downloading...
            </>
          ) : (
            <>
              <Download className="w-4 h-4 mr-2" />
              Download Card
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
