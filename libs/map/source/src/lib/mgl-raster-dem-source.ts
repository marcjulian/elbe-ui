import { Directive, OnChanges, SimpleChanges, inject, input } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { RasterDEMSourceSpecification } from 'maplibre-gl';
import { tap } from 'rxjs/operators';
import { MglSource } from './mgl-source';

/**
 * `mgl-raster-dem-source` - a raster DEM source
 * @see [raster DEM](https://maplibre.org/maplibre-style-spec/sources/#raster-dem)
 *
 * @category Directives
 */
@Directive({
  selector: '[mglRasterDemSource], mgl-raster-dem-source',
  hostDirectives: [{ directive: MglSource, inputs: ['id'] }],
})
export class MglRasterDemSource implements OnChanges {
  /** Init injections */
  private readonly sourceDirective = inject(MglSource);

  /** Dynamic input */
  readonly url = input<RasterDEMSourceSpecification['url']>();

  /** Dynamic input */
  readonly tiles = input<RasterDEMSourceSpecification['tiles']>();

  /** Dynamic input */
  readonly bounds = input<RasterDEMSourceSpecification['bounds']>();

  /** Dynamic input */
  readonly minzoom = input<RasterDEMSourceSpecification['minzoom']>();

  /** Dynamic input */
  readonly maxzoom = input<RasterDEMSourceSpecification['maxzoom']>();

  /** Dynamic input */
  readonly tileSize = input<RasterDEMSourceSpecification['tileSize']>();

  /** Dynamic input */
  readonly attribution = input<RasterDEMSourceSpecification['attribution']>();

  /** Dynamic input */
  readonly encoding = input<RasterDEMSourceSpecification['encoding']>();

  /** Dynamic input */
  readonly redFactor = input<RasterDEMSourceSpecification['redFactor']>();

  /** Dynamic input */
  readonly greenFactor = input<RasterDEMSourceSpecification['greenFactor']>();

  /** Dynamic input */
  readonly blueFactor = input<RasterDEMSourceSpecification['blueFactor']>();

  /** Dynamic input */
  readonly baseShift = input<RasterDEMSourceSpecification['baseShift']>();

  /** Dynamic input */
  readonly volatile = input<RasterDEMSourceSpecification['volatile']>();

  constructor() {
    this.sourceDirective.loadSource$
      .pipe(
        tap(() => this.sourceDirective.addSource(this.getRasterDEMSourceSpecification())),
        takeUntilDestroyed(),
      )
      .subscribe();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (!this.sourceDirective.sourceId()) {
      return;
    }
    if (
      (changes['url'] && !changes['url'].isFirstChange()) ||
      (changes['tiles'] && !changes['tiles'].isFirstChange()) ||
      (changes['bounds'] && !changes['bounds'].isFirstChange()) ||
      (changes['minzoom'] && !changes['minzoom'].isFirstChange()) ||
      (changes['maxzoom'] && !changes['maxzoom'].isFirstChange()) ||
      (changes['tileSize'] && !changes['tileSize'].isFirstChange()) ||
      (changes['attribution'] && !changes['attribution'].isFirstChange()) ||
      (changes['encoding'] && !changes['encoding'].isFirstChange()) ||
      (changes['redFactor'] && !changes['redFactor'].isFirstChange()) ||
      (changes['greenFactor'] && !changes['greenFactor'].isFirstChange()) ||
      (changes['blueFactor'] && !changes['blueFactor'].isFirstChange()) ||
      (changes['baseShift'] && !changes['baseShift'].isFirstChange()) ||
      (changes['volatile'] && !changes['volatile'].isFirstChange())
    ) {
      this.sourceDirective.refresh();
    }
  }

  getRasterDEMSourceSpecification(): RasterDEMSourceSpecification {
    return {
      type: 'raster-dem',
      url: this.url(),
      tiles: this.tiles(),
      bounds: this.bounds(),
      minzoom: this.minzoom(),
      maxzoom: this.maxzoom(),
      tileSize: this.tileSize(),
      attribution: this.attribution(),
      encoding: this.encoding(),
      redFactor: this.redFactor(),
      greenFactor: this.greenFactor(),
      blueFactor: this.blueFactor(),
      baseShift: this.baseShift(),
      volatile: this.volatile(),
    };
  }
}
