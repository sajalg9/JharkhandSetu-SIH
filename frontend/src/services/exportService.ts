import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { CompleteItinerary } from '@/types/ai-planner';
import { format } from 'date-fns';

export class ItineraryExportService {
  
  // Export itinerary as PDF
  static async exportToPDF(itinerary: CompleteItinerary): Promise<void> {
    try {
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 20;
      let currentY = margin;

      // Add title
      pdf.setFontSize(20);
      pdf.setFont('helvetica', 'bold');
      pdf.text(itinerary.title, margin, currentY);
      currentY += 15;

      // Add description
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'normal');
      const descriptionLines = pdf.splitTextToSize(itinerary.description, pageWidth - 2 * margin);
      pdf.text(descriptionLines, margin, currentY);
      currentY += descriptionLines.length * 6 + 10;

      // Add trip overview
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Trip Overview', margin, currentY);
      currentY += 10;

      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      pdf.text(`Duration: ${itinerary.days.length} days`, margin, currentY);
      currentY += 6;
      pdf.text(`Total Cost: ₹${itinerary.totalCost.amount.toLocaleString()}`, margin, currentY);
      currentY += 6;
      pdf.text(`Group Size: ${itinerary.preferences.groupSize} ${itinerary.preferences.groupType}`, margin, currentY);
      currentY += 6;
      pdf.text(`Travel Style: ${itinerary.preferences.travelStyle}`, margin, currentY);
      currentY += 15;

      // Add cost breakdown
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Cost Breakdown', margin, currentY);
      currentY += 10;

      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      itinerary.totalCost.breakdown.forEach(item => {
        pdf.text(`${item.item}: ₹${item.amount.toLocaleString()}`, margin, currentY);
        currentY += 6;
      });
      currentY += 10;

      // Add daily itinerary
      for (const day of itinerary.days) {
        // Check if we need a new page
        if (currentY > pageHeight - 50) {
          pdf.addPage();
          currentY = margin;
        }

        // Day header
        pdf.setFontSize(14);
        pdf.setFont('helvetica', 'bold');
        pdf.text(`Day ${day.day}: ${day.title}`, margin, currentY);
        currentY += 8;

        pdf.setFontSize(10);
        pdf.setFont('helvetica', 'normal');
        pdf.text(format(new Date(day.date), 'EEEE, MMMM d, yyyy'), margin, currentY);
        currentY += 6;
        
        const dayDescLines = pdf.splitTextToSize(day.description, pageWidth - 2 * margin);
        pdf.text(dayDescLines, margin, currentY);
        currentY += dayDescLines.length * 6 + 5;

        // Weather info
        pdf.text(`Weather: ${day.weather.condition}, ${day.weather.temperature.min}°-${day.weather.temperature.max}°C`, margin, currentY);
        currentY += 8;

        // Activities
        day.activities.forEach((activity, index) => {
          // Check page space
          if (currentY > pageHeight - 30) {
            pdf.addPage();
            currentY = margin;
          }

          pdf.setFont('helvetica', 'bold');
          pdf.text(`${activity.time} - ${activity.title}`, margin + 5, currentY);
          currentY += 6;

          pdf.setFont('helvetica', 'normal');
          const activityDescLines = pdf.splitTextToSize(activity.description, pageWidth - 2 * margin - 10);
          pdf.text(activityDescLines, margin + 5, currentY);
          currentY += activityDescLines.length * 6;

          pdf.text(`Location: ${activity.location.name}`, margin + 5, currentY);
          currentY += 6;
          pdf.text(`Cost: ₹${activity.cost.amount} | Duration: ${activity.duration} min`, margin + 5, currentY);
          currentY += 6;

          if (activity.tips && activity.tips.length > 0) {
            pdf.text('Tips:', margin + 5, currentY);
            currentY += 6;
            activity.tips.forEach(tip => {
              const tipLines = pdf.splitTextToSize(`• ${tip}`, pageWidth - 2 * margin - 15);
              pdf.text(tipLines, margin + 10, currentY);
              currentY += tipLines.length * 6;
            });
          }
          currentY += 5;
        });

        // Accommodation
        if (day.accommodation) {
          pdf.setFont('helvetica', 'bold');
          pdf.text('Accommodation:', margin + 5, currentY);
          currentY += 6;

          pdf.setFont('helvetica', 'normal');
          pdf.text(`${day.accommodation.name} (${day.accommodation.type})`, margin + 5, currentY);
          currentY += 6;
          pdf.text(`Price: ₹${day.accommodation.priceRange.min}-₹${day.accommodation.priceRange.max}`, margin + 5, currentY);
          currentY += 8;
        }

        pdf.text(`Day Total: ₹${day.totalCost.toLocaleString()}`, margin, currentY);
        currentY += 15;
      }

      // Add tips and contacts
      if (currentY > pageHeight - 50) {
        pdf.addPage();
        currentY = margin;
      }

      if (itinerary.tips && itinerary.tips.length > 0) {
        pdf.setFontSize(14);
        pdf.setFont('helvetica', 'bold');
        pdf.text('Travel Tips', margin, currentY);
        currentY += 10;

        pdf.setFontSize(10);
        pdf.setFont('helvetica', 'normal');
        itinerary.tips.forEach((tip, index) => {
          const tipLines = pdf.splitTextToSize(`${index + 1}. ${tip}`, pageWidth - 2 * margin);
          pdf.text(tipLines, margin, currentY);
          currentY += tipLines.length * 6 + 3;
        });
        currentY += 10;
      }

      // Emergency contacts
      if (itinerary.emergencyContacts && itinerary.emergencyContacts.length > 0) {
        pdf.setFontSize(14);
        pdf.setFont('helvetica', 'bold');
        pdf.text('Emergency Contacts', margin, currentY);
        currentY += 10;

        pdf.setFontSize(10);
        pdf.setFont('helvetica', 'normal');
        itinerary.emergencyContacts.forEach(contact => {
          pdf.text(`${contact.name} (${contact.type}): ${contact.phone}`, margin, currentY);
          currentY += 6;
        });
      }

      // Add footer
      const totalPages = pdf.internal.getNumberOfPages();
      for (let i = 1; i <= totalPages; i++) {
        pdf.setPage(i);
        pdf.setFontSize(8);
        pdf.setFont('helvetica', 'normal');
        pdf.text(`Generated by JharkhandSetu AI Trip Planner - Page ${i} of ${totalPages}`, 
                 margin, pageHeight - 10);
        pdf.text(format(new Date(), 'PPpp'), pageWidth - margin - 50, pageHeight - 10);
      }

      // Save the PDF
      const fileName = `${itinerary.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_itinerary.pdf`;
      pdf.save(fileName);

    } catch (error) {
      console.error('Error generating PDF:', error);
      throw new Error('Failed to generate PDF. Please try again.');
    }
  }

  // Export itinerary data as JSON
  static exportAsJSON(itinerary: CompleteItinerary): void {
    try {
      const dataStr = JSON.stringify(itinerary, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      
      const link = document.createElement('a');
      link.href = URL.createObjectURL(dataBlob);
      link.download = `${itinerary.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_itinerary.json`;
      link.click();
      
      URL.revokeObjectURL(link.href);
    } catch (error) {
      console.error('Error exporting JSON:', error);
      throw new Error('Failed to export itinerary data.');
    }
  }

  // Generate shareable text summary
  static generateShareableText(itinerary: CompleteItinerary): string {
    let text = `🌟 ${itinerary.title}\n\n`;
    text += `📍 ${itinerary.description}\n\n`;
    text += `📅 Duration: ${itinerary.days.length} days\n`;
    text += `💰 Budget: ₹${itinerary.totalCost.amount.toLocaleString()}\n`;
    text += `👥 Group: ${itinerary.preferences.groupSize} ${itinerary.preferences.groupType}\n`;
    text += `🎯 Style: ${itinerary.preferences.travelStyle}\n\n`;

    text += `📋 Daily Highlights:\n`;
    itinerary.days.forEach(day => {
      text += `\nDay ${day.day}: ${day.title}\n`;
      text += `📅 ${format(new Date(day.date), 'MMM d, yyyy')}\n`;
      const mainActivities = day.activities.slice(0, 2);
      mainActivities.forEach(activity => {
        text += `• ${activity.title} at ${activity.location.name}\n`;
      });
      if (day.activities.length > 2) {
        text += `• ...and ${day.activities.length - 2} more activities\n`;
      }
    });

    if (itinerary.highlights && itinerary.highlights.length > 0) {
      text += `\n✨ Trip Highlights:\n`;
      itinerary.highlights.slice(0, 5).forEach(highlight => {
        text += `• ${highlight}\n`;
      });
    }

    text += `\n🔗 Plan your Jharkhand trip with JharkhandSetu AI Trip Planner!`;
    
    return text;
  }

  // Share via Web Share API
  static async shareViaWebAPI(itinerary: CompleteItinerary): Promise<void> {
    if (navigator.share) {
      try {
        const shareText = this.generateShareableText(itinerary);
        
        await navigator.share({
          title: itinerary.title,
          text: shareText,
          url: window.location.href
        });
      } catch (error) {
        if (error instanceof Error && error.name !== 'AbortError') {
          console.error('Error sharing:', error);
          throw error;
        }
      }
    } else {
      throw new Error('Web Share API not supported');
    }
  }

  // Copy to clipboard
  static async copyToClipboard(itinerary: CompleteItinerary): Promise<void> {
    try {
      const shareText = this.generateShareableText(itinerary);
      await navigator.clipboard.writeText(shareText);
    } catch (error) {
      console.error('Error copying to clipboard:', error);
      throw new Error('Failed to copy to clipboard');
    }
  }

  // Generate WhatsApp share link
  static generateWhatsAppLink(itinerary: CompleteItinerary): string {
    const text = this.generateShareableText(itinerary);
    const encodedText = encodeURIComponent(text);
    return `https://wa.me/?text=${encodedText}`;
  }

  // Generate email share link
  static generateEmailLink(itinerary: CompleteItinerary): string {
    const subject = encodeURIComponent(`Check out my ${itinerary.title} itinerary!`);
    const body = encodeURIComponent(this.generateShareableText(itinerary));
    return `mailto:?subject=${subject}&body=${body}`;
  }

  // Generate Twitter share link
  static generateTwitterLink(itinerary: CompleteItinerary): string {
    const text = `Just planned an amazing ${itinerary.days.length}-day trip to Jharkhand! 🌟 ${itinerary.title} - Check it out! #JharkhandTourism #TravelPlanning`;
    const encodedText = encodeURIComponent(text);
    return `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodeURIComponent(window.location.href)}`;
  }

  // Save to local storage
  static saveToLocalStorage(itinerary: CompleteItinerary): void {
    try {
      const savedItineraries = this.getSavedItineraries();
      const existingIndex = savedItineraries.findIndex(saved => saved.id === itinerary.id);
      
      if (existingIndex >= 0) {
        savedItineraries[existingIndex] = itinerary;
      } else {
        savedItineraries.push(itinerary);
      }
      
      localStorage.setItem('saved_itineraries', JSON.stringify(savedItineraries));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
      throw new Error('Failed to save itinerary locally');
    }
  }

  // Get saved itineraries from local storage
  static getSavedItineraries(): CompleteItinerary[] {
    try {
      const saved = localStorage.getItem('saved_itineraries');
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error('Error loading saved itineraries:', error);
      return [];
    }
  }

  // Remove from local storage
  static removeFromLocalStorage(itineraryId: string): void {
    try {
      const savedItineraries = this.getSavedItineraries();
      const filtered = savedItineraries.filter(itinerary => itinerary.id !== itineraryId);
      localStorage.setItem('saved_itineraries', JSON.stringify(filtered));
    } catch (error) {
      console.error('Error removing from localStorage:', error);
      throw new Error('Failed to remove itinerary');
    }
  }

  // Generate calendar events (ICS format)
  static generateCalendarEvents(itinerary: CompleteItinerary): string {
    let icsContent = 'BEGIN:VCALENDAR\n';
    icsContent += 'VERSION:2.0\n';
    icsContent += 'PRODID:-//JharkhandSetu//AI Trip Planner//EN\n';
    icsContent += 'CALSCALE:GREGORIAN\n';

    itinerary.days.forEach(day => {
      day.activities.forEach(activity => {
        const startDate = new Date(day.date);
        const [hours, minutes] = activity.time.split(':');
        startDate.setHours(parseInt(hours), parseInt(minutes));
        
        const endDate = new Date(startDate);
        endDate.setMinutes(endDate.getMinutes() + activity.duration);

        const formatDate = (date: Date) => {
          return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
        };

        icsContent += 'BEGIN:VEVENT\n';
        icsContent += `UID:${activity.id || Date.now()}-${day.day}@jharkhands etu.com\n`;
        icsContent += `DTSTART:${formatDate(startDate)}\n`;
        icsContent += `DTEND:${formatDate(endDate)}\n`;
        icsContent += `SUMMARY:${activity.title}\n`;
        icsContent += `DESCRIPTION:${activity.description}\\n\\nLocation: ${activity.location.name}\\nCost: ₹${activity.cost.amount}\n`;
        icsContent += `LOCATION:${activity.location.name}, ${activity.location.address || ''}\n`;
        icsContent += 'END:VEVENT\n';
      });
    });

    icsContent += 'END:VCALENDAR\n';
    return icsContent;
  }

  // Download calendar file
  static downloadCalendarFile(itinerary: CompleteItinerary): void {
    try {
      const icsContent = this.generateCalendarEvents(itinerary);
      const blob = new Blob([icsContent], { type: 'text/calendar' });
      
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `${itinerary.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_calendar.ics`;
      link.click();
      
      URL.revokeObjectURL(link.href);
    } catch (error) {
      console.error('Error generating calendar file:', error);
      throw new Error('Failed to generate calendar file');
    }
  }
}