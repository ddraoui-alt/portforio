/**
 * Scroll Reveal Script
 * Animates elements when they come into view during scrolling
 */

interface ScrollRevealOptions {
  threshold?: number;
  rootMargin?: string;
  animationClass?: string;
}

class ScrollReveal {
  private observer: IntersectionObserver;
  private reveledElements = new Set<Element>();

  constructor(options: ScrollRevealOptions = {}) {
    const {
      threshold = 0.1,
      rootMargin = "0px 0px -50px 0px",
      animationClass = "scroll-reveal",
    } = options;

    const observerOptions: IntersectionObserverInit = {
      threshold,
      rootMargin,
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (
          entry.isIntersecting &&
          !this.reveledElements.has(entry.target)
        ) {
          this.revealElement(entry.target as HTMLElement, animationClass);
          this.reveledElements.add(entry.target);
        }
      });
    }, observerOptions);
  }

  private revealElement(element: HTMLElement, animationClass: string) {
    // Determine animation type based on data attributes or position
    const animationType = element.dataset.animation || this.getDefaultAnimation(element);
    
    element.classList.add(animationClass, animationType);
    
    // Trigger animation by forcing reflow
    void element.offsetWidth;
  }

  private getDefaultAnimation(element: HTMLElement): string {
    const position = element.dataset.position || "center";
    const animations: { [key: string]: string } = {
      left: "fade-in-left",
      right: "fade-in-right",
      top: "fade-in-down",
      bottom: "fade-in-up",
      center: "fade-in-up",
    };
    return animations[position] || "fade-in-up";
  }

  public observe(elements: HTMLElement[] | NodeListOf<Element> | string) {
    let nodeList: HTMLElement[];

    if (typeof elements === "string") {
      nodeList = Array.from(document.querySelectorAll(elements));
    } else if (elements instanceof NodeList) {
      nodeList = Array.from(elements);
    } else {
      nodeList = elements;
    }

    nodeList.forEach((el) => {
      this.observer.observe(el);
    });
  }

  public observeAll() {
    // Observe all elements with data-reveal attribute
    const elements = document.querySelectorAll("[data-reveal]");
    this.observe(elements);

    // Observe common section elements
    const sections = document.querySelectorAll("section");
    this.observe(Array.from(sections));

    // Observe cards
    const cards = document.querySelectorAll(".project-card, .glass-card");
    this.observe(Array.from(cards));

    // Observe timeline items
    const timelineItems = document.querySelectorAll(".timeline-card");
    this.observe(Array.from(timelineItems));
  }

  public disconnect() {
    this.observer.disconnect();
  }
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  const reveal = new ScrollReveal({
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  });

  reveal.observeAll();

  // Expose to window for manual control if needed
  (window as any).ScrollReveal = reveal;
});

// Add Intersection Observer polyfill check
if (!("IntersectionObserver" in window)) {
  console.warn(
    "IntersectionObserver is not supported. Scroll animations will not work."
  );
}
