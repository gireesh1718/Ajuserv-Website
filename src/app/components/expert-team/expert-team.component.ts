import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface TeamMember {
  id: string;
  name: string;
  position: string;
  image: string;
  socialLinks: {
    linkedin?: string;
    twitter?: string;
    email?: string;
  };
}

@Component({
  selector: 'app-expert-team',
  standalone: true,
  templateUrl: './expert-team.component.html',
  styleUrls: ['./expert-team.component.css'],
  imports: [CommonModule]
})
export class ExpertTeamComponent implements OnInit {
  teamMembers: TeamMember[] = [
    {
      id: '1',
      name: 'Sarah Johnson',
      position: 'Chief Executive Officer',
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400',
      socialLinks: {
        linkedin: 'https://linkedin.com/in/sarah-johnson',
        twitter: 'https://twitter.com/sarahjohnson',
        email: 'sarah@company.com'
      }
    },
    {
      id: '2',
      name: 'Michael Chen',
      position: 'Operations Manager',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
      socialLinks: {
        linkedin: 'https://linkedin.com/in/michael-chen',
        email: 'michael@company.com'
      }
    },
    {
      id: '3',
      name: 'Emily Rodriguez',
      position: 'Technical Team Lead',
      image: 'https://images.pexels.com/photos/3782235/pexels-photo-3782235.jpeg?auto=compress&cs=tinysrgb&w=400',
      socialLinks: {
        linkedin: 'https://linkedin.com/in/emily-rodriguez',
        twitter: 'https://twitter.com/emilydev',
        email: 'emily@company.com'
      }
    },
    {
      id: '4',
      name: 'David Lee',
      position: 'Marketing Director',
      image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400',
      socialLinks: {
        linkedin: 'https://linkedin.com/in/david-lee',
        twitter: 'https://twitter.com/davidmarketing',
        email: 'david@company.com'
      }
    },
    {
      id: '5',
      name: 'Jessica Kim',
      position: 'Product Manager',
      image: 'https://images.pexels.com/photos/3760341/pexels-photo-3760341.jpeg?auto=compress&cs=tinysrgb&w=400',
      socialLinks: {
        linkedin: 'https://linkedin.com/in/jessica-kim',
        email: 'jessica@company.com'
      }
    },
    {
      id: '6',
      name: 'Alex Rodriguez',
      position: 'Head of Cybersecurity',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400',
      socialLinks: {
        linkedin: 'https://linkedin.com/in/alex-rodriguez',
        twitter: 'https://twitter.com/alexsec',
        email: 'alex@company.com'
      }
    },
    {
      id: '7',
      name: 'Maria Garcia',
      position: 'UX Design Director',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
      socialLinks: {
        linkedin: 'https://linkedin.com/in/maria-garcia',
        email: 'maria@company.com'
      }
    },
    {
      id: '8',
      name: 'Robert Wilson',
      position: 'Chief Technology Officer',
      image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400',
      socialLinks: {
        linkedin: 'https://linkedin.com/in/robert-wilson',
        twitter: 'https://twitter.com/roberttech',
        email: 'robert@company.com'
      }
    }
  ];

  currentSlide = 0;
  itemsPerSlide = 4;
  screenWidth = 0;

  ngOnInit() {
    this.updateItemsPerSlide();
  }

  @HostListener('window:resize', ['$event'])
  onResize() {
    this.updateItemsPerSlide();
  }

  updateItemsPerSlide() {
    this.screenWidth = window.innerWidth;
    
    if (this.screenWidth >= 1200) {
      this.itemsPerSlide = 4;
    } else if (this.screenWidth >= 768) {
      this.itemsPerSlide = 3;
    } else if (this.screenWidth >= 480) {
      this.itemsPerSlide = 2;
    } else {
      this.itemsPerSlide = 1;
    }

    // Adjust current slide if necessary
    const maxSlide = Math.ceil(this.teamMembers.length / this.itemsPerSlide) - 1;
    if (this.currentSlide > maxSlide) {
      this.currentSlide = maxSlide;
    }
  }

  get totalSlides(): number {
    return Math.ceil(this.teamMembers.length / this.itemsPerSlide);
  }

  get visibleMembers(): TeamMember[] {
    const start = this.currentSlide * this.itemsPerSlide;
    const end = start + this.itemsPerSlide;
    return this.teamMembers.slice(start, end);
  }

  get canGoPrevious(): boolean {
    return this.currentSlide > 0;
  }

  get canGoNext(): boolean {
    return this.currentSlide < this.totalSlides - 1;
  }

  previousSlide(): void {
    if (this.canGoPrevious) {
      this.currentSlide--;
    }
  }

  nextSlide(): void {
    if (this.canGoNext) {
      this.currentSlide++;
    }
  }

  goToSlide(index: number): void {
    if (index >= 0 && index < this.totalSlides) {
      this.currentSlide = index;
    }
  }

  onSocialLinkClick(url: string): void {
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  trackByMemberId(index: number, member: TeamMember): string {
    return member.id;
  }
}