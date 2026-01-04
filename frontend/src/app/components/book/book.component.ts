import { Component, OnInit, AfterViewInit, ViewChild, ElementRef, HostListener, Output, EventEmitter } from '@angular/core';
import { gsap } from 'gsap';
import { Howl } from 'howler';

@Component({
  selector: 'app-book',
  templateUrl: './book.component.html',
  styleUrls: ['./book.component.css']
})
export class BookComponent implements OnInit, AfterViewInit {
  @ViewChild('bookContainer', { static: false }) bookContainer!: ElementRef;
  @ViewChild('pagesContainer', { static: false }) pagesContainer!: ElementRef;
  @Output() closeBook = new EventEmitter<void>();

  currentPage = 0;
  totalPages = 6;
  isBookOpen = false;
  isFlipping = false;
  pageFlipSound!: Howl;

  ngOnInit() {
    this.pageFlipSound = new Howl({
      src: ['assets/sounds/page-flip.mp3'],
      volume: 0.4,
      preload: true,
      onloaderror: () => {
        console.log('Page flip sound file not found. Using silent fallback.');
      }
    });
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.openBookAnimation();
      this.initializePages();
    }, 100);
  }

  initializePages() {
    const pagesContainer = this.pagesContainer.nativeElement;
    const spreads = pagesContainer.querySelectorAll('.page-spread') as NodeListOf<HTMLElement>;
    const containerWidth = pagesContainer.offsetWidth;
    
    spreads.forEach((spread, index) => {
      if (index === 0) {
        gsap.set(spread, { 
          x: 0, 
          opacity: 1, 
          zIndex: 10 - index, 
          display: 'flex',
          rotationY: 0,
          transformOrigin: 'left center'
        });
      } else {
        gsap.set(spread, { 
          x: index * containerWidth, 
          opacity: 0, 
          zIndex: 10 - index, 
          display: 'none',
          rotationY: 0,
          transformOrigin: 'left center'
        });
      }
    });
  }

  openBookAnimation() {
    const bookElement = this.bookContainer.nativeElement;
    
    gsap.fromTo(bookElement, 
      {
        scale: 0.5,
        opacity: 0,
        rotationY: -30
      },
      {
        scale: 1,
        opacity: 1,
        rotationY: 0,
        duration: 1.5,
        ease: 'power3.out',
        onComplete: () => {
          this.isBookOpen = true;
        }
      }
    );
  }

  flipPage(direction: 'next' | 'prev') {
    if (this.isFlipping) return;

    if (direction === 'next' && this.currentPage < this.totalPages - 1) {
      this.isFlipping = true;
      this.animatePageFlip(direction, () => {
        this.currentPage++;
        this.isFlipping = false;
      });
    } else if (direction === 'prev' && this.currentPage > 0) {
      this.isFlipping = true;
      this.animatePageFlip(direction, () => {
        this.currentPage--;
        this.isFlipping = false;
      });
    }
  }

  animatePageFlip(direction: 'next' | 'prev', onComplete: () => void) {
    const pagesContainer = this.pagesContainer.nativeElement;
    const spreads = pagesContainer.querySelectorAll('.page-spread') as NodeListOf<HTMLElement>;
    const containerWidth = pagesContainer.offsetWidth;
    
    // Play sound effect
    try {
      this.pageFlipSound.play();
    } catch (e) {
      // Sound file might not exist, continue without sound
    }

    if (direction === 'next') {
      const currentSpread = spreads[this.currentPage];
      const nextSpread = spreads[this.currentPage + 1];
      
      if (currentSpread && nextSpread) {
        // Realistic page flip: rotate current spread like a page turning
        gsap.to(currentSpread, {
          rotationY: -180,
          duration: 1,
          ease: 'power1.inOut',
          transformStyle: 'preserve-3d',
          transformOrigin: 'left center',
          zIndex: 5,
          onComplete: () => {
            gsap.set(currentSpread, { display: 'none', rotationY: 0, x: -containerWidth });
          }
        });
        
        // Show next spread
        gsap.set(nextSpread, { display: 'flex', x: containerWidth, rotationY: 0, opacity: 0 });
        gsap.to(nextSpread, {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: 'power1.inOut',
          zIndex: 10,
          onComplete: onComplete
        });
      }
    } else {
      const currentSpread = spreads[this.currentPage];
      const prevSpread = spreads[this.currentPage - 1];
      
      if (currentSpread && prevSpread) {
        // Flip current spread back
        gsap.to(currentSpread, {
          x: containerWidth,
          opacity: 0,
          duration: 1,
          ease: 'power1.inOut',
          zIndex: 5,
          onComplete: () => {
            gsap.set(currentSpread, { display: 'none' });
          }
        });
        
        // Show previous spread with realistic page turn
        gsap.set(prevSpread, { display: 'flex', x: -containerWidth, rotationY: -180, transformOrigin: 'left center' });
        gsap.to(prevSpread, {
          rotationY: 0,
          x: 0,
          opacity: 1,
          duration: 1,
          ease: 'power1.inOut',
          transformStyle: 'preserve-3d',
          transformOrigin: 'left center',
          zIndex: 10,
          onComplete: onComplete
        });
      }
    }
  }

  closeBookHandler() {
    const bookElement = this.bookContainer.nativeElement;
    
    gsap.to(bookElement, {
      scale: 0.5,
      opacity: 0,
      rotationY: -30,
      duration: 1,
      ease: 'power3.in',
      onComplete: () => {
        this.closeBook.emit();
      }
    });
  }

  @HostListener('window:keydown', ['$event'])
  handleKeyDown(event: KeyboardEvent) {
    if (event.key === 'ArrowLeft') {
      this.flipPage('prev');
    } else if (event.key === 'ArrowRight') {
      this.flipPage('next');
    } else if (event.key === 'Escape') {
      this.closeBookHandler();
    }
  }
}
